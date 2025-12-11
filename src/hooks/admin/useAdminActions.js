import { useMutation, useQueryClient } from '@tanstack/react-query';
import { MOCK_ALL_USERS, MOCK_COACHES_FOR_ASSIGNMENT } from '../../mocks/adminMockData';

// Local storage keys for persisting changes in mock mode
const USERS_STORAGE_KEY = 'admin_mock_users';

// Get users from localStorage or use default mock data
function getStoredUsers() {
  try {
    const stored = localStorage.getItem(USERS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : MOCK_ALL_USERS;
  } catch {
    return MOCK_ALL_USERS;
  }
}

// Save users to localStorage
function saveUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

/**
 * Hook to assign a coach to a user
 */
export function useAssignCoach() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, coachId }) => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      const users = getStoredUsers();
      const userIndex = users.findIndex(u => u.id === userId);
      const coach = MOCK_COACHES_FOR_ASSIGNMENT.find(c => c.id === coachId);

      if (userIndex === -1) {
        throw new Error('User not found');
      }

      if (!coach) {
        throw new Error('Coach not found');
      }

      users[userIndex] = {
        ...users[userIndex],
        assignedCoachId: coachId,
        assignedCoachName: coach.fullName,
      };

      saveUsers(users);

      return { success: true, user: users[userIndex] };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'user-details'] });
    },
  });
}

/**
 * Hook to remove coach assignment from a user
 */
export function useRemoveCoach() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId) => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));

      const users = getStoredUsers();
      const userIndex = users.findIndex(u => u.id === userId);

      if (userIndex === -1) {
        throw new Error('User not found');
      }

      users[userIndex] = {
        ...users[userIndex],
        assignedCoachId: null,
        assignedCoachName: null,
      };

      saveUsers(users);

      return { success: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'user-details'] });
    },
  });
}

/**
 * Hook to update user role
 */
export function useUpdateUserRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, newRole }) => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      const users = getStoredUsers();
      const userIndex = users.findIndex(u => u.id === userId);

      if (userIndex === -1) {
        throw new Error('User not found');
      }

      users[userIndex] = {
        ...users[userIndex],
        role: newRole,
        // Clear tier if becoming coach/admin
        tier: newRole === 'CUSTOMER' ? users[userIndex].tier : null,
      };

      saveUsers(users);

      return { success: true, user: users[userIndex] };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'user-details'] });
    },
  });
}

/**
 * Hook to update user status
 */
export function useUpdateUserStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, newStatus }) => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));

      const users = getStoredUsers();
      const userIndex = users.findIndex(u => u.id === userId);

      if (userIndex === -1) {
        throw new Error('User not found');
      }

      users[userIndex] = {
        ...users[userIndex],
        status: newStatus,
      };

      saveUsers(users);

      return { success: true, user: users[userIndex] };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'user-details'] });
    },
  });
}

/**
 * Hook to get available coaches for assignment
 */
export function useAvailableCoachesForAssignment() {
  return {
    data: MOCK_COACHES_FOR_ASSIGNMENT.filter(c => c.isAvailable),
    isLoading: false,
  };
}

export default {
  useAssignCoach,
  useRemoveCoach,
  useUpdateUserRole,
  useUpdateUserStatus,
};
