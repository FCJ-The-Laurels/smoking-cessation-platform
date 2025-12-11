import { useQuery } from '@tanstack/react-query';
import { getStoredRooms, CURRENT_USER_ID, getOtherParticipant } from '../../mocks/chatMockData';

/**
 * Hook to fetch chat rooms for the current user
 *
 * Currently uses mock data. Will be replaced with real API when backend is ready.
 *
 * @returns {Object} React Query result with chat rooms
 */
export function useChatRooms() {
  return useQuery({
    queryKey: ['chat', 'rooms'],
    queryFn: async () => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));

      const rooms = getStoredRooms();

      // Filter rooms where current user is a participant
      const userRooms = rooms.filter(room =>
        room.participants.some(p => p.id === CURRENT_USER_ID)
      );

      // Sort by last message time (most recent first)
      userRooms.sort((a, b) =>
        new Date(b.updatedAt) - new Date(a.updatedAt)
      );

      // Add computed fields
      const enrichedRooms = userRooms.map(room => ({
        ...room,
        otherParticipant: getOtherParticipant(room, CURRENT_USER_ID),
      }));

      return {
        rooms: enrichedRooms,
        total: enrichedRooms.length,
        unreadTotal: enrichedRooms.reduce((sum, r) => sum + (r.unreadCount || 0), 0),
      };
    },
    staleTime: 30 * 1000, // 30 seconds
    refetchInterval: 60 * 1000, // Refetch every minute
  });
}

export default useChatRooms;
