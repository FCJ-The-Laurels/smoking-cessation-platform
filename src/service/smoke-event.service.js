import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Smoke Event Service
 *
 * Handles smoke event tracking and statistics:
 * - Report SMOKE or URGE events
 * - Get event history
 * - Get statistics (daily/weekly/monthly)
 * - Get detailed streak information
 *
 * API Documentation: API_PROCESS_DOCUMENTATION.md - Flow 6
 */

const smokeEventService = {
  /**
   * Report a smoke event
   *
   * POST /api/programs/{programId}/smoke-events
   * Body: { eventType, kind, puffs?, reason?, note?, eventAt? }
   *
   * @param {string} programId - Program ID
   * @param {Object} eventData - Event details
   * @returns {Promise<Object>} Created event
   *
   * Event types:
   * - SMOKE: User smoked (only type supported by backend)
   *
   * Kind (required):
   * - SLIP: 1-2 cigarettes
   * - RELAPSE: resumed smoking
   *
   * WARNING: SMOKE events reset streak to 0
   */
  async reportEvent(programId, eventData) {
    try {
      // Map frontend field names to backend field names
      const backendData = {
        eventType: 'SMOKE', // Backend only supports SMOKE
        kind: eventData.kind || 'SLIP', // Required, default to SLIP
        puffs: eventData.puffs || 0,
        reason: eventData.trigger || eventData.reason || null, // Frontend uses 'trigger', backend uses 'reason'
        note: eventData.notes || eventData.note || null, // Frontend uses 'notes', backend uses 'note'
        eventAt: eventData.timestamp || eventData.eventAt || new Date().toISOString(),
      };

      const response = await api.post(
        BACKEND_API.program.smokeEvents.report(programId),
        backendData
      );
      return response;
    } catch (error) {
      console.error('Error reporting smoke event:', error);
      throw error;
    }
  },

  /**
   * Get smoke event history
   *
   * GET /api/programs/{programId}/smoke-events/history
   *
   * @param {string} programId - Program ID
   * @returns {Promise<Array>} List of smoke events
   *
   * Response format:
   * [
   *   {
   *     eventId: "uuid",
   *     eventType: "SMOKE" | "URGE",
   *     kind: "SLIP" | "RELAPSE" | null,
   *     puffs: 5,
   *     trigger: "Stress",
   *     notes: "Had a tough day at work",
   *     timestamp: "2025-12-04T14:30:00Z"
   *   }
   * ]
   */
  async getHistory(programId) {
    try {
      const response = await api.get(
        BACKEND_API.program.smokeEvents.history(programId)
      );
      return response;
    } catch (error) {
      console.error('Error fetching smoke event history:', error);
      throw error;
    }
  },

  /**
   * Get smoke event statistics
   *
   * GET /api/programs/{programId}/smoke-events/stats?period=WEEK
   *
   * @param {string} programId - Program ID
   * @param {string} period - Period (WEEK | MONTH | ALL)
   * @returns {Promise<Object>} Statistics data
   *
   * Response format:
   * {
   *   period: "WEEK",
   *   totalSmokeEvents: 3,
   *   totalUrges: 12,
   *   totalPuffs: 25,
   *   dailyBreakdown: [
   *     { date: "2025-12-01", smokeEvents: 1, urges: 3, puffs: 8 },
   *     { date: "2025-12-02", smokeEvents: 0, urges: 2, puffs: 0 }
   *   ],
   *   commonTriggers: [
   *     { trigger: "Stress", count: 5 },
   *     { trigger: "Social", count: 3 }
   *   ]
   * }
   */
  async getStats(programId, period = 'WEEK') {
    try {
      const response = await api.get(
        BACKEND_API.program.smokeEvents.stats(programId, period)
      );
      return response;
    } catch (error) {
      console.error('Error fetching smoke event stats:', error);
      throw error;
    }
  },

  /**
   * Get detailed streak information
   *
   * GET /api/programs/{programId}/streak
   *
   * @param {string} programId - Program ID
   * @returns {Promise<Object>} Streak data
   *
   * Response format:
   * {
   *   currentStreak: 5,
   *   bestStreak: 12,
   *   daysWithoutSmoke: 5,
   *   lastSmokeEvent: "2025-11-29T10:00:00Z" | null,
   *   streakStartDate: "2025-11-29T10:00:00Z"
   * }
   */
  async getStreak(programId) {
    try {
      const response = await api.get(
        BACKEND_API.program.smokeEvents.streak(programId)
      );
      return response;
    } catch (error) {
      console.error('Error fetching streak:', error);
      throw error;
    }
  },
};

export default smokeEventService;
