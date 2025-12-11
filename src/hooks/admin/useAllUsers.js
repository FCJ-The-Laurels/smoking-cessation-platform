import { useQuery } from '@tanstack/react-query';
import { BACKEND_API } from '../../config/api.config';
import authService from '../../service/auth-service';

/**
 * Hook to fetch all users in the system (Admin only)
 * Calls Lambda AdminListUsersFunction via API Gateway
 *
 * @param {Object} options - Query options
 * @param {string} options.search - Search term for filtering (client-side)
 * @param {string} options.role - Filter by role (CUSTOMER, COACH, ADMIN) - client-side
 * @param {string} options.tier - Filter by tier (BASIC, PREMIUM, VIP) - client-side
 * @param {string} options.status - Filter by status (ACTIVE, INACTIVE, SUSPENDED) - client-side
 * @returns {Object} React Query result with users data
 */
export function useAllUsers(options = {}) {
  const { search = '', role = '', tier = '', status = '' } = options;

  return useQuery({
    queryKey: ['admin', 'users', { search, role, tier, status }],
    queryFn: async () => {
      const token = authService.getIdToken();
      if (!token) {
        throw new Error('Not authenticated');
      }

      const baseUrl = BACKEND_API.adminOperations.baseUrl;
      const response = await fetch(`${baseUrl}/admin/users`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      
      // Lambda returns { users: [...], nextToken: ... }
      let users = data.users || [];

      // Client-side filtering (Lambda may not support all filters)
      if (search) {
        const searchLower = search.toLowerCase();
        users = users.filter(u => 
          u.email?.toLowerCase().includes(searchLower) ||
          u.fullName?.toLowerCase().includes(searchLower) ||
          u.sub?.toLowerCase().includes(searchLower)
        );
      }

      if (role) {
        users = users.filter(u => u.role?.toUpperCase() === role.toUpperCase());
      }

      if (tier) {
        users = users.filter(u => u.tier?.toUpperCase() === tier.toUpperCase());
      }

      if (status) {
        users = users.filter(u => u.status?.toUpperCase() === status.toUpperCase());
      }

      // Calculate stats
      const stats = {
        total: users.length,
        customers: users.filter(u => u.role?.toUpperCase() === 'CUSTOMER').length,
        coaches: users.filter(u => u.role?.toUpperCase() === 'COACH').length,
        admins: users.filter(u => u.role?.toUpperCase() === 'ADMIN').length,
        active: users.filter(u => u.status?.toUpperCase() === 'ACTIVE').length,
      };

      return {
        users,
        stats,
        nextToken: data.nextToken,
      };
    },
    staleTime: 2 * 60 * 1000, // 2 minutes
    retry: 1,
  });
}

export default useAllUsers;
