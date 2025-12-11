import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Badge Code to Emoji Mapping
 * Maps backend badge codes to display emojis
 */
const BADGE_EMOJI_MAP = {
  // Quiz badges
  'QUIZ_LV1': '📝',
  'QUIZ_LV2': '📈',
  'QUIZ_LV3': '🎓',
  // Streak badges
  'STREAK_LV1': '🔥',
  'STREAK_LV2': '💪',
  'STREAK_LV3': '⚔️',
  // Program badges
  'PROG_LV1': '🚀',
  'PROG_LV2': '🏃',
  'PROG_LV3': '🏆',
};

/**
 * Transform backend badge response to frontend format
 * @param {Object} backendResponse - Raw response from backend (grouped by category)
 * @returns {Array} Flat array of badges with emoji icons
 */
function transformBadgeResponse(backendResponse) {
  const badges = [];

  // Backend returns badges grouped by category: { QUIZ: [...], STREAK: [...], PROGRAM: [...] }
  for (const category of Object.keys(backendResponse)) {
    const categoryBadges = backendResponse[category];
    if (Array.isArray(categoryBadges)) {
      for (const badge of categoryBadges) {
        badges.push({
          id: badge.code,
          code: badge.code,
          name: badge.name,
          description: badge.description,
          category: badge.category,
          level: badge.level,
          icon: BADGE_EMOJI_MAP[badge.code] || '🏅',
          isLocked: !badge.earnedAt,
          earnedAt: badge.earnedAt || null,
          progress: badge.progress || null,
        });
      }
    }
  }

  // Sort by category and level
  return badges.sort((a, b) => {
    if (a.category !== b.category) {
      return a.category.localeCompare(b.category);
    }
    return a.level - b.level;
  });
}

/**
 * Badge Service
 *
 * Handles badge and achievement operations.
 * Badges are auto-awarded by the backend based on user actions.
 */

export const badgeService = {
  /**
   * Get earned badges
   *
   * GET /api/me/badges
   *
   * @returns {Promise<Array>} List of earned badges
   * @returns {string} return[].id - Badge ID
   * @returns {string} return[].name - Badge name
   * @returns {string} return[].icon - Icon URL or emoji
   * @returns {string} return[].earnedAt - ISO-8601 datetime
   * @returns {string} return[].description - Badge description
   *
   * @example
   * const badges = await badgeService.getEarnedBadges();
   * // [
   * //   {
   * //     id: 'badge-1',
   * //     name: 'Khởi Hành',
   * //     icon: '🚀',
   * //     earnedAt: '2025-12-04T10:00:00Z',
   * //     description: 'Bắt đầu hành trình cai thuốc'
   * //   }
   * // ]
   */
  async getEarnedBadges() {
    try {
      const response = await api.get(BACKEND_API.program.dashboard.badges);
      return response;
    } catch (error) {
      console.error('[Badge Service] Error fetching earned badges:', error);
      throw error;
    }
  },

  /**
   * Get all badges (including locked/unearned)
   *
   * GET /api/me/badges/all
   *
   * @returns {Promise<Array>} List of all badges
   * @returns {string} return[].id - Badge ID
   * @returns {string} return[].name - Badge name
   * @returns {string} return[].icon - Icon URL or emoji
   * @returns {boolean} return[].isLocked - Whether badge is locked
   * @returns {string} return[].earnedAt - ISO-8601 datetime (null if locked)
   * @returns {string} return[].description - Badge description
   * @returns {Object} return[].progress - Progress toward unlocking (if applicable)
   *
   * @example
   * const allBadges = await badgeService.getAllBadges();
   * // [
   * //   { id: '1', name: 'Khởi Hành', isLocked: false, earnedAt: '...' },
   * //   { id: '2', name: 'Tuần 1', isLocked: true, progress: { current: 3, target: 7 } }
   * // ]
   */
  async getAllBadges() {
    try {
      const response = await api.get(BACKEND_API.program.dashboard.allBadges);
      // Transform backend response (grouped by category) to flat array with emoji icons
      return transformBadgeResponse(response);
    } catch (error) {
      console.error('[Badge Service] Error fetching all badges:', error);
      throw error;
    }
  },
};

export default badgeService;
