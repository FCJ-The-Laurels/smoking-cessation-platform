import { useMutation, useQueryClient } from '@tanstack/react-query';
import paymentService from '../service/payment.service';
import { toast } from 'react-toastify';

/**
 * Hook to upgrade program subscription
 * Creates MoMo payment and redirects to payment page
 *
 * @returns {object} Mutation object for upgrading subscription
 */
export const useUpgradeProgram = () => {
  return useMutation({
    mutationFn: (data) => paymentService.upgradeSubscription(data),
    onSuccess: (result) => {
      // MoMo payment created successfully
      // Redirect user to MoMo payment page
      if (result.payUrl) {
        toast.info('Đang chuyển đến trang thanh toán MoMo...');

        // Redirect to MoMo payment page
        window.location.href = result.payUrl;
      } else {
        toast.error('Không nhận được URL thanh toán. Vui lòng thử lại.');
      }

      return result;
    },
    onError: (error) => {
      console.error('Failed to upgrade subscription:', error);

      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        'Không thể tạo thanh toán. Vui lòng thử lại sau.';

      toast.error(errorMessage);
    },
  });
};

/**
 * Hook to check payment transaction status
 * Used after payment callback
 *
 * @param {string} momoTransId - MoMo transaction ID
 * @param {boolean} enabled - Enable query
 * @returns {object} Query result with transaction status
 */
export const useCheckTransactionStatus = (userId, enabled = false) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => paymentService.getUserInfoById(userId),
    enabled: enabled && !!userId,
    onSuccess: (data) => {
      // Payment successful, invalidate program queries
      queryClient.invalidateQueries(['programs']);
      queryClient.invalidateQueries(['dashboardData']);
      queryClient.invalidateQueries(['userInfo']); // refresh subscription data

      toast.success('Thanh toán thành công! Chương trình của bạn đã được nâng cấp.');

      return data;
    },
    onError: (error) => {
      console.error('Failed to check transaction status:', error);
      toast.error('Không thể kiểm tra trạng thái thanh toán.');
    },
  });
};
