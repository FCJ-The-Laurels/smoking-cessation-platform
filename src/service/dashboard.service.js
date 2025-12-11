import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';
import userService from './user.service';
import authService from './auth-service';

/**
 * Dashboard Service
 *
 * Main aggregator service for dashboard data.
 * GET /api/me returns program data, then merges with User Service data for subscription.
 *
 * NOTE: Program Service /api/me is for CUSTOMERS only (has programs).
 * COACH users skip program data and only fetch userInfo.
 */

// Helper to decode JWT and get user groups
function getUserGroupsFromToken() {
  try {
    const token = authService.getIdToken();
    if (!token) return [];
    
    // Decode JWT payload (middle part)
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload));
    return decoded['cognito:groups'] || [];
  } catch (e) {
    console.warn('[Dashboard Service] Could not decode token for groups:', e);
    return [];
  }
}

function getUserIdFromToken() {
  try {
    const token = authService.getIdToken();
    if (!token) return null;
    
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload));
    return decoded.sub || null;
  } catch {
    return null;
  }
}

export const dashboardService = {
  /**
   * Get dashboard data (main aggregator)
   *
   * For CUSTOMER: Fetches program data + user info
   * For COACH: Only fetches user info (no program)
   *
   * @returns {Promise<Object>} Dashboard data with merged userInfo
   */
  async getMe() {
    try {
      // Check if user is coach from JWT token
      const userGroups = getUserGroupsFromToken();
      const isCoach = userGroups.includes('coach');

      let programData = null;
      let userInfo = null;

      // COACH: Skip program service (coaches don't have programs)
      if (!isCoach) {
        try {
          programData = await api.get(BACKEND_API.program.dashboard.me);
        } catch (err) {
          console.warn('[Dashboard Service] Could not fetch program data:', err.message);
        }
      }

      // Fetch user info from User Service (for both customer and coach)
      try {
        userInfo = await userService.getUserInfoByUserId();
      } catch (err) {
        console.warn('[Dashboard Service] Could not fetch userInfo:', err.message);
      }

      // For coach: return minimal dashboard data
      if (isCoach) {
        return {
          userId: getUserIdFromToken(),
          isCoach: true,
          userInfo,
          subscription: {
            tier: 'COACH',
            status: 'ACTIVE',
            expiresAt: null,
          },
          activeProgram: null,
          dueQuizzes: [],
          streakInfo: null,
        };
      }

      // For customer: merge program data with user info
      const mergedSubscription = userInfo
        ? {
            tier: userInfo.subscriptionTier || programData?.subscription?.tier || 'BASIC',
            status: userInfo.subscriptionStatus || programData?.subscription?.status || 'ACTIVE',
            expiresAt: userInfo.subscriptionExpiresAt || programData?.subscription?.expiresAt || null,
          }
        : programData?.subscription;

      return {
        ...programData,
        subscription: mergedSubscription,
        userInfo,
      };
    } catch (error) {
      console.error('[Dashboard Service] Error fetching /api/me:', error);
      throw error;
    }
  },

  /**
   * Get earned badges (GET /api/me/badges)
   *
   * @returns {Promise<Array>} List of earned badges
   *
   * @example
   * const badges = await dashboardService.getEarnedBadges();
   * console.log(badges); // [{ id, name, icon, earnedAt, ... }]
   */
  async getEarnedBadges() {
    try {
      const response = await api.get(BACKEND_API.program.dashboard.badges);
      return response;
    } catch (error) {
      console.error('[Dashboard Service] Error fetching earned badges:', error);
      throw error;
    }
  },

  /**
   * Get all badges (including locked) (GET /api/me/badges/all)
   *
   * @returns {Promise<Array>} List of all badges (earned + locked)
   *
   * @example
   * const allBadges = await dashboardService.getAllBadges();
   * console.log(allBadges); // [{ id, name, icon, isLocked, progress, ... }]
   */
  async getAllBadges() {
    try {
      const response = await api.get(BACKEND_API.program.dashboard.allBadges);
      return response;
    } catch (error) {
      console.error('[Dashboard Service] Error fetching all badges:', error);
      throw error;
    }
  },
};

export default dashboardService;
