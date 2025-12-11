import { BACKEND_API } from '../config/api.config';
import apiClient from './api-client';
import userService from './user.service';

/**
 * Coach Service
 * Handles coach-related API calls
 *
 * Lambda CustomerListCoachesFunction returns: { coaches: [{sub, email}, ...], nextToken }
 * We enrich with user-info for display (fullName, avatarUrl, etc.)
 */

class CoachService {
  /**
   * Get list of available coaches from Cognito group
   * Calls Lambda CustomerListCoachesFunction via API Gateway /customer/coaches
   *
   * @param {string} nextToken - Pagination token (optional)
   * @returns {Promise<Object>} { coaches: Array, nextToken: string|null }
   */
  async getAvailableCoaches(nextToken = null) {
    try {
      const url = nextToken
        ? `${BACKEND_API.coach.available}?nextToken=${encodeURIComponent(nextToken)}`
        : BACKEND_API.coach.available;

      const response = await apiClient.get(url);

      // Lambda returns { coaches: [{sub, email}], nextToken }
      // apiClient may unwrap or not, handle both cases
      const data = response.data || response;
      const rawCoaches = data.coaches || [];

      // Enrich coaches with user-info (name, avatar, etc.)
      const enrichedCoaches = await this.enrichCoachesWithUserInfo(rawCoaches);

      return {
        coaches: enrichedCoaches,
        nextToken: data.nextToken || null,
      };
    } catch (error) {
      console.error('Error fetching available coaches:', error);
      throw error;
    }
  }

  /**
   * Enrich coach list with user profile info from User Service
   * @param {Array} coaches - Array of {sub, email}
   * @returns {Promise<Array>} Enriched coaches with name, avatar, etc.
   */
  async enrichCoachesWithUserInfo(coaches) {
    if (!coaches || coaches.length === 0) return [];

    const enriched = await Promise.all(
      coaches.map(async (coach) => {
        // Default coach info from Cognito
        const defaultInfo = {
          id: coach.sub,
          sub: coach.sub, // Keep sub for backward compatibility
          email: coach.email,
          name: coach.email?.split('@')[0] || 'Coach',
          fullName: null,
          avatarUrl: null,
          bio: 'Coach ho tro cai thuoc la',
          specialization: 'Cai thuoc la',
          available: true,
          currentUserCount: 0,
          maxUsers: 3,
        };

        try {
          // Try to get user info from User Service (may not exist for coaches)
          const userInfo = await userService.getUserInfoById(coach.sub);
          
          // Only override if userInfo exists and has data
          if (userInfo) {
            return {
              ...defaultInfo,
              name: userInfo.fullName || defaultInfo.name,
              fullName: userInfo.fullName || null,
              avatarUrl: userInfo.avatarUrl || null,
              phoneNumber: userInfo.phoneNumber || null,
              bio: userInfo.bio || defaultInfo.bio,
              specialization: userInfo.specialization || defaultInfo.specialization,
            };
          }
          
          return defaultInfo;
        } catch (err) {
          // 404 or other errors - return basic info from Cognito
          console.warn(`[CoachService] Could not enrich coach ${coach.sub}: ${err.message}`);
          return defaultInfo;
        }
      })
    );

    return enriched;
  }

  /**
   * Get all coaches (admin only)
   * Calls Lambda AdminListCoachesFunction via API Gateway /admin/coaches
   *
   * @returns {Promise<Array>} List of all coaches
   */
  async getAllCoaches() {
    try {
      const response = await apiClient.get(BACKEND_API.coach.list);
      const data = response.data || response;
      const rawCoaches = data.coaches || data || [];

      // Enrich with user info
      const enrichedCoaches = await this.enrichCoachesWithUserInfo(
        Array.isArray(rawCoaches) ? rawCoaches : []
      );

      return enrichedCoaches;
    } catch (error) {
      console.error('Error fetching all coaches:', error);
      throw error;
    }
  }

  /**
   * Get coach details by ID
   *
   * @param {string} coachId - Coach ID (Cognito sub)
   * @returns {Promise<Object>} Coach details
   */
  async getCoachDetails(coachId) {
    try {
      // First try to get from user-info
      const userInfo = await userService.getUserInfoById(coachId);

      return {
        id: coachId,
        email: userInfo?.email || null,
        name: userInfo?.fullName || 'Coach',
        fullName: userInfo?.fullName || null,
        avatarUrl: userInfo?.avatarUrl || null,
        phoneNumber: userInfo?.phoneNumber || null,
        bio: userInfo?.bio || 'Coach cai thuoc la chuyen nghiep',
        specialization: userInfo?.specialization || 'Cai thuoc la',
        available: true,
      };
    } catch (error) {
      console.error(`Error fetching coach ${coachId}:`, error);
      throw error;
    }
  }

  /**
   * Select a coach and create conversation
   * @param {string} coachId - Coach ID to select
   * @returns {Promise<Object>} Created conversation
   */
  async selectCoach(coachId) {
    try {
      // This will be handled by AppSync mutation to create conversation
      // For now, return the coach ID
      console.log('Coach selected:', coachId);
      return { coachId, success: true };
    } catch (error) {
      console.error('Error selecting coach:', error);
      throw error;
    }
  }
}

export default new CoachService();
