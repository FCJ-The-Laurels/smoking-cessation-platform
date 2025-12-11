import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Program Service
 *
 * Handles program lifecycle operations:
 * - Create program (enrollment)
 * - Pause/Resume/End program
 * - Trial status check
 *
 * Note: Most program data is fetched via GET /api/me (dashboardService.getMe)
 */

export const programService = {
  /**
   * Create a new program (Enrollment)
   *
   * POST /v1/programs
   * Side effect: User receives "Khởi Hành" (PROG_LV1) badge
   *
   * @param {Object} data
   * @param {string} data.planTemplateId - Plan template ID (from onboarding recommendation)
   * @param {boolean} data.trial - true: 7-day trial | false: Paid immediately
   * @param {string|null} data.coachId - Optional coach ID to assign
   *
   * @returns {Promise<Object>} Created program data (ProgramRes)
   *
   * @throws {409} Conflict - User already has an active program
   *
   * @example
   * const program = await programService.createProgram({
   *   planTemplateId: 'uuid-template',
   *   trial: true,
   *   coachId: null
   * });
   */
  async createProgram(data) {
    try {
      const response = await api.post(BACKEND_API.program.enrollment.createProgram, data);
      console.log('[Program Service] Program created successfully:', response);
      return response;
    } catch (error) {
      console.error('[Program Service] Error creating program:', error);
      throw error;
    }
  },

  /**
   * Get active program for current user
   *
   * GET /v1/programs/active
   *
   * @returns {Promise<Object|null>} Active program data or null if no active program
   *
   * Response format:
   * {
   *   id: "uuid",
   *   userId: "uuid",
   *   planTemplateId: "uuid",
   *   status: "ACTIVE",
   *   startedAt: "2025-12-01T00:00:00Z",
   *   currentDay: 5,
   *   totalDays: 60,
   *   isTrial: true,
   *   trialEndDate: "2025-12-08T00:00:00Z"
   * }
   *
   * @example
   * const activeProgram = await programService.getActiveProgram();
   * if (activeProgram) {
   *   console.log(`Day ${activeProgram.currentDay} of ${activeProgram.totalDays}`);
   * } else {
   *   // Redirect to onboarding
   * }
   */
  async getActiveProgram() {
    try {
      const response = await api.get(BACKEND_API.program.enrollment.activeProgram);
      console.log('[Program Service] Active program fetched:', response);
      return response;
    } catch (error) {
      // If no active program, backend returns 404
      if (error.response?.status === 404) {
        console.log('[Program Service] No active program found');
        return null;
      }
      console.error('[Program Service] Error fetching active program:', error);
      throw error;
    }
  },

  /**
   * Get program history (all programs: Active, Completed, Cancelled)
   *
   * GET /v1/programs
   *
   * @returns {Promise<Array>} List of all programs for current user
   *
   * Response format:
   * [
   *   {
   *     id: "uuid",
   *     templateCode: "L1_30D",
   *     templateName: "Lộ trình 30 ngày",
   *     status: "ACTIVE" | "COMPLETED" | "CANCELLED" | "PAUSED",
   *     currentDay: 5,
   *     totalDays: 30,
   *     trial: true,
   *     trialRemainingDays: 2,
   *     createdAt: "2025-12-01T00:00:00Z"
   *   }
   * ]
   *
   * @example
   * const history = await programService.getProgramHistory();
   * const completed = history.filter(p => p.status === 'COMPLETED');
   */
  async getProgramHistory() {
    try {
      const response = await api.get(BACKEND_API.program.enrollment.history);
      console.log('[Program Service] Program history fetched:', response);
      return Array.isArray(response) ? response : [];
    } catch (error) {
      console.error('[Program Service] Error fetching program history:', error);
      throw error;
    }
  },

  /**
   * Get progress detail for a program
   *
   * GET /api/programs/{programId}/progress
   *
   * @param {string} programId - Program ID
   * @returns {Promise<Object>} Progress detail
   *
   * Response format:
   * {
   *   percentComplete: 16.67,
   *   stepsCompleted: 5,
   *   stepsTotal: 30,
   *   currentDay: 5,
   *   totalDays: 30
   * }
   *
   * @example
   * const progress = await programService.getProgressDetail(programId);
   * console.log(`Progress: ${progress.percentComplete}%`);
   */
  async getProgressDetail(programId) {
    try {
      const response = await api.get(BACKEND_API.program.progress.detail(programId));
      console.log('[Program Service] Progress detail fetched:', response);
      return response;
    } catch (error) {
      console.error('[Program Service] Error fetching progress detail:', error);
      throw error;
    }
  },

  /**
   * Pause a program
   *
   * POST /api/programs/{id}/pause
   *
   * WARNING: Pausing disqualifies user from "Kiên Trì" (Perseverance)
   * and "Về Đích" (Completion) badges.
   *
   * @param {string} programId - Program ID
   * @returns {Promise<Object>} Updated program status
   *
   * @example
   * await programService.pauseProgram(programId);
   */
  async pauseProgram(programId) {
    try {
      const response = await api.post(BACKEND_API.program.management.pause(programId));
      console.log('[Program Service] Program paused:', programId);
      return response;
    } catch (error) {
      console.error('[Program Service] Error pausing program:', error);
      throw error;
    }
  },

  /**
   * Resume a paused program
   *
   * POST /api/programs/{id}/resume
   *
   * @param {string} programId - Program ID
   * @returns {Promise<Object>} Updated program status
   *
   * @example
   * await programService.resumeProgram(programId);
   */
  async resumeProgram(programId) {
    try {
      const response = await api.post(BACKEND_API.program.management.resume(programId));
      console.log('[Program Service] Program resumed:', programId);
      return response;
    } catch (error) {
      console.error('[Program Service] Error resuming program:', error);
      throw error;
    }
  },

  /**
   * End a program (early termination)
   *
   * POST /api/programs/{id}/end
   *
   * @param {string} programId - Program ID
   * @returns {Promise<Object>} Updated program status
   *
   * @example
   * await programService.endProgram(programId);
   */
  async endProgram(programId) {
    try {
      const response = await api.post(BACKEND_API.program.management.end(programId));
      console.log('[Program Service] Program ended:', programId);
      return response;
    } catch (error) {
      console.error('[Program Service] Error ending program:', error);
      throw error;
    }
  },

  /**
   * Get trial status for a program
   *
   * GET /api/programs/{id}/trial-status
   *
   * @param {string} programId - Program ID
   * @returns {Promise<Object>} Trial status
   * @returns {boolean} return.isTrial
   * @returns {number} return.trialRemainingDays
   * @returns {string} return.trialExpiresAt - ISO-8601 datetime
   *
   * @example
   * const trialStatus = await programService.getTrialStatus(programId);
   * if (trialStatus.trialRemainingDays <= 0) {
   *   // Show upgrade modal
   * }
   */
  async getTrialStatus(programId) {
    try {
      const response = await api.get(BACKEND_API.program.management.trialStatus(programId));
      return response;
    } catch (error) {
      console.error('[Program Service] Error fetching trial status:', error);
      throw error;
    }
  },

  /**
   * Upgrade subscription (mock payment)
   *
   * POST /api/subscriptions/upgrade
   *
   * @param {Object} data
   * @param {string} data.targetTier - Target tier (PREMIUM, VIP)
   *
   * @returns {Promise<Object>} Updated subscription
   *
   * @example
   * await programService.upgradeSubscription({ targetTier: 'PREMIUM' });
   */
  async upgradeSubscription(data) {
    try {
      const response = await api.post(BACKEND_API.program.subscription.upgrade, data);
      console.log('[Program Service] Subscription upgraded:', response);
      return response;
    } catch (error) {
      console.error('[Program Service] Error upgrading subscription:', error);
      throw error;
    }
  },
};

export default programService;
