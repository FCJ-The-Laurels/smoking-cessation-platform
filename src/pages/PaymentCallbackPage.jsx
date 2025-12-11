import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import {
  Box,
  Container,
  Paper,
  Typography,
  CircularProgress,
  Button,
  Alert,
  Divider,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import {
  CheckCircle as SuccessIcon,
  Error as ErrorIcon,
  Home as HomeIcon,
  Receipt as ReceiptIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext';
import paymentService from '../service/payment.service';
import { formatPrice } from '../constants/subscriptionTiers';
import { CACHE_KEYS } from '../utils/cacheKeys';

/**
 * Payment Callback Page
 * Handles MoMo payment redirect after user completes payment
 *
 * Query Parameters from MoMo:
 * - partnerCode: MoMo partner code
 * - orderId: Our order ID
 * - requestId: Our request ID
 * - amount: Payment amount
 * - orderInfo: Order description
 * - orderType: Order type
 * - transId: MoMo transaction ID
 * - resultCode: Payment result (0 = success)
 * - message: Result message
 * - payType: Payment method
 * - responseTime: Response timestamp
 * - extraData: Extra data we sent
 * - signature: MoMo signature
 */
const PaymentCallbackPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [transactionData, setTransactionData] = useState(null);
  const [error, setError] = useState(null);

  // Extract MoMo callback parameters
  const resultCode = searchParams.get('resultCode');
  const message = searchParams.get('message');
  const orderId = searchParams.get('orderId');
  const transId = searchParams.get('transId'); // MoMo transaction ID
  const amount = searchParams.get('amount');
  const orderInfo = searchParams.get('orderInfo');

  useEffect(() => {
    handlePaymentCallback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resultCode, transId, amount, orderInfo]);

  const handlePaymentCallback = async () => {
    setLoading(true);

    try {
      // Check if we have required parameters
      if (!resultCode) {
        throw new Error('Thiếu thông tin thanh toán. URL không hợp lệ.');
      }

      // MoMo resultCode: 0 = success, others = failed
      const isSuccess = resultCode === '0';

      if (isSuccess && transId) {
        // Payment successful - fetch updated user info by userId (from token)
        setVerifying(true);
        const userInfo = await paymentService.getUserInfoById(user?.sub);

        setTransactionData({
          transId,
          amount,
          orderInfo,
          userInfo,
        });
        setPaymentStatus('success');

        // Refresh cached data so UI shows upgraded status
        // CRITICAL: Use correct cache keys that match useDashboardData
        queryClient.invalidateQueries({ queryKey: CACHE_KEYS.me });
        queryClient.invalidateQueries({ queryKey: ['userInfo'] });
        queryClient.invalidateQueries({ queryKey: CACHE_KEYS.program.active() });
      } else {
        setPaymentStatus('failed');
        setError(message || 'Thanh toán thất bại');
      }
    } catch (err) {
      console.error('Payment callback error:', err);
      setPaymentStatus('error');
      setError(err.message || 'Không thể xác minh thanh toán. Vui lòng liên hệ hỗ trợ.');

      toast.error('Lỗi xác minh thanh toán');
    } finally {
      setLoading(false);
      setVerifying(false);
    }
  };

  const handleGoToDashboard = () => {
    navigate('/dashboard');
  };

  const handleViewPaymentHistory = () => {
    navigate('/payment/history');
  };

  const handleRetryPayment = () => {
    navigate('/dashboard');
    toast.info('Vui lòng thử lại từ trang dashboard');
  };

  // Loading state
  if (loading) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        bgcolor="grey.50"
      >
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 3 }}>
          {verifying ? 'Đang xác minh thanh toán...' : 'Đang xử lý kết quả thanh toán...'}
        </Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        {/* Success State */}
        {paymentStatus === 'success' && (
          <Box textAlign="center">
            <SuccessIcon
              sx={{
                fontSize: 80,
                color: 'success.main',
                mb: 2,
              }}
            />
            <Typography variant="h4" gutterBottom>
              Thanh toán thành công!
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              Cảm ơn bạn đã nâng cấp chương trình. Chúc bạn thành công trên hành trình cai thuốc lá!
            </Typography>

            <Divider sx={{ my: 3 }} />

            {/* Transaction Details */}
            <Box sx={{ textAlign: 'left', mb: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                <ReceiptIcon sx={{ mr: 1 }} />
                Thông tin giao dịch
              </Typography>
              <List>
                <ListItem>
                  <ListItemText
                    primary="Mã giao dịch"
                    secondary={transId || orderId}
                  />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="Số tiền"
                    secondary={formatPrice(parseInt(amount) || 0)}
                  />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="Mô tả"
                    secondary={orderInfo || 'Nâng cấp chương trình'}
                  />
                </ListItem>
                {transactionData?.subscriptionType && (
                  <ListItem>
                    <ListItemText
                      primary="Gói đăng ký"
                      secondary={transactionData.subscriptionType}
                    />
                  </ListItem>
                )}
              </List>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<HomeIcon />}
                onClick={handleGoToDashboard}
              >
                Về trang chủ
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<ReceiptIcon />}
                onClick={handleViewPaymentHistory}
              >
                Xem lịch sử
              </Button>
            </Box>
          </Box>
        )}

        {/* Failed State */}
        {(paymentStatus === 'failed' || paymentStatus === 'error') && (
          <Box textAlign="center">
            <ErrorIcon
              sx={{
                fontSize: 80,
                color: 'error.main',
                mb: 2,
              }}
            />
            <Typography variant="h4" gutterBottom>
              Thanh toán không thành công
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              {error || 'Đã có lỗi xảy ra trong quá trình thanh toán.'}
            </Typography>

            {orderId && (
              <Alert severity="info" sx={{ mb: 3 }}>
                Mã đơn hàng: <strong>{orderId}</strong>
                <br />
                Vui lòng liên hệ hỗ trợ nếu bạn đã thanh toán nhưng chưa nhận được nâng cấp.
              </Alert>
            )}

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 3 }}>
              <Button
                variant="contained"
                size="large"
                onClick={handleRetryPayment}
              >
                Thử lại
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<HomeIcon />}
                onClick={handleGoToDashboard}
              >
                Về trang chủ
              </Button>
            </Box>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default PaymentCallbackPage;
