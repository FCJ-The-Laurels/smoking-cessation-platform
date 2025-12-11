import { useMutation, useQueryClient } from '@tanstack/react-query';
import chatService from '../service/chat.service';
import { toast } from 'react-toastify';

/**
 * Hook to create a chat room
 * BR-023: Auto-create chat room when user selects coach
 * BR-028: Check VIP/trial status before creating
 *
 * @returns {object} Mutation object for creating chat room
 */
export const useCreateChatRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => chatService.createChatRoom(data),
    onSuccess: (data) => {
      // Invalidate chat rooms query to refetch
      queryClient.invalidateQueries(['chatRooms']);

      toast.success('Đã tạo phòng chat với coach thành công!');

      return data;
    },
    onError: (error) => {
      console.error('Failed to create chat room:', error);

      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        'Không thể tạo phòng chat. Vui lòng thử lại sau.';

      toast.error(errorMessage);
    },
  });
};
