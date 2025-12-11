import { useQuery } from '@tanstack/react-query';
import chatService from '../service/chat.service';

/**
 * Hook to fetch user's chat rooms
 * BR-029: User can only see chat rooms they're in
 *
 * @param {boolean} enabled - Enable query (default: true)
 * @returns {object} Query result with chat rooms
 */
export const useChatRooms = (enabled = true) => {
  return useQuery({
    queryKey: ['chatRooms'],
    queryFn: () => chatService.getMyChatRooms(),
    enabled,
    staleTime: 2 * 60 * 1000, // 2 minutes
    cacheTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
    onError: (error) => {
      console.error('Failed to fetch chat rooms:', error);
    },
  });
};

/**
 * Hook to fetch specific chat room
 *
 * @param {string} roomId - Chat room ID
 * @param {boolean} enabled - Enable query
 * @returns {object} Query result with chat room details
 */
export const useChatRoom = (roomId, enabled = true) => {
  return useQuery({
    queryKey: ['chatRooms', roomId],
    queryFn: () => chatService.getChatRoom(roomId),
    enabled: enabled && !!roomId,
    staleTime: 2 * 60 * 1000,
    cacheTime: 5 * 60 * 1000,
    retry: 2,
  });
};

/**
 * Hook to fetch messages in a chat room
 * BR-018: Paginated message history
 *
 * @param {string} roomId - Chat room ID
 * @param {number} page - Page number
 * @param {number} size - Page size
 * @param {boolean} enabled - Enable query
 * @returns {object} Query result with messages
 */
export const useChatMessages = (roomId, page = 0, size = 50, enabled = true) => {
  return useQuery({
    queryKey: ['chatMessages', roomId, page, size],
    queryFn: () => chatService.getMessages(roomId, page, size),
    enabled: enabled && !!roomId,
    staleTime: 1 * 60 * 1000, // 1 minute
    cacheTime: 3 * 60 * 1000, // 3 minutes
    retry: 2,
    keepPreviousData: true, // For pagination
  });
};
