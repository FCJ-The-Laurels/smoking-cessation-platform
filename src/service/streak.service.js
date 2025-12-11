import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Streak Service
 *
 * Handles streak-related operations.
 * Streak represents consecutive days without smoking.
 */

export const streakService = {
  /**
   * Get detailed streak information
   *
   * GET /api/programs/{programId}/streak
   *
   * @param {string} programId - Program ID
   *
   * @returns {Promise<Object>} Streak data
   * @returns {number} return.currentStreak - Current consecutive smoke-free days
   * @returns {number} return.longestStreak - Best streak achieved
   * @returns {number} return.daysWithoutSmoke - Total smoke-free days (not necessarily consecutive)
   * @returns {string} return.lastSmokeEvent - ISO-8601 datetime of last smoke event (null if never)
   * @returns {Array} return.streakHistory - Historical streak data (optional)
   *
   * @example
   * const streak = await streakService.getStreak(programId);
   * // {
   * //   currentStreak: 5,
   * //   longestStreak: 12,
   * //   daysWithoutSmoke: 25,
   * //   lastSmokeEvent: '2025-11-30T10:00:00Z'
   * // }
   */
  async getStreak(programId) {
    try {
      const response = await api.get(BACKEND_API.program.smokeEvents.streak(programId));
      return response;
    } catch (error) {
      console.error('[Streak Service] Error fetching streak:', error);
      throw error;
    }
  },
};

export default streakService;
