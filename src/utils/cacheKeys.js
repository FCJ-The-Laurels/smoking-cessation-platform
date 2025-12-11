/**
 * React Query Cache Keys
 *
 * Centralized cache keys for React Query to ensure consistency
 * across the application and prevent cache key mismatches.
 *
 * Usage:
 * ```javascript
 * import { CACHE_KEYS } from '../utils/cacheKeys';
 *
 * useQuery({
 *   queryKey: CACHE_KEYS.me,
 *   queryFn: dashboardService.getMe
 * });
 * ```
 */

export const CACHE_KEYS = {
  // ========================================
  // DASHBOARD & USER DATA
  // ========================================

  /**
   * Main dashboard aggregator (GET /api/me)
   * Returns: { subscription, activeProgram, dueQuizzes, streakInfo }
   * Stale time: 5 minutes
   */
  me: ['me'],

  // ========================================
  // PROGRAM
  // ========================================

  /**
   * Program-related cache keys
   */
  program: {
    /**
     * Single program details
     * @param {string} id - Program ID
     */
    byId: (id) => ['program', id],

    /**
     * Active program (GET /v1/programs/active)
     * Stale time: 5 minutes
     */
    active: () => ['program', 'active'],

    /**
     * Active program from dashboard (extracted from /api/me)
     * Shortcut for accessing data.activeProgram
     */
    fromDashboard: () => ['me', 'activeProgram'],
  },

  // ========================================
  // DAILY TASKS
  // ========================================

  /**
   * Today's tasks for a program
   * @param {string} programId - Program ID
   * Stale time: 30 seconds (real-time feel)
   */
  todayTasks: (programId) => ['todayTasks', programId],

  /**
   * Content module by code
   * @param {string} code - Content module code
   */
  contentModule: (code) => ['contentModule', code],

  // ========================================
  // QUIZ
  // ========================================

  /**
   * All quizzes (list)
   * Stale time: 5 minutes
   */
  quizzes: () => ['quizzes'],

  /**
   * Due quizzes (extracted from /api/me)
   * Shortcut for accessing data.dueQuizzes
   */
  dueQuizzes: () => ['quizzes', 'due'],

  /**
   * Single quiz attempt
   * @param {string} attemptId - Quiz attempt ID
   */
  quizAttempt: (attemptId) => ['quiz', 'attempt', attemptId],

  // ========================================
  // SMOKE EVENTS & TRACKING
  // ========================================

  /**
   * Smoke events history
   * @param {string} programId - Program ID
   * @param {Object} filters - Optional filters (date range, type, etc.)
   * Stale time: 2 minutes
   */
  smokeHistory: (programId, filters = {}) => ['smokeHistory', programId, filters],

  /**
   * Smoke events statistics
   * @param {string} programId - Program ID
   * @param {string} period - Period (WEEK, MONTH, YEAR)
   * Stale time: 2 minutes
   */
  smokeStats: (programId, period) => ['smokeStats', programId, period],

  // ========================================
  // STREAK
  // ========================================

  /**
   * Detailed streak information for a program
   * @param {string} programId - Program ID
   * Stale time: 1 minute
   */
  streak: (programId) => ['streak', programId],

  /**
   * Streak info (extracted from /api/me)
   * Shortcut for accessing data.streakInfo
   */
  streakInfo: () => ['me', 'streakInfo'],

  // ========================================
  // BADGES & ACHIEVEMENTS
  // ========================================

  badges: {
    /**
     * Earned badges (GET /api/me/badges)
     * Stale time: 10 minutes
     */
    earned: () => ['badges', 'earned'],

    /**
     * All badges including locked (GET /api/me/badges/all)
     * Stale time: 10 minutes
     */
    all: () => ['badges', 'all'],
  },

  // ========================================
  // ONBOARDING
  // ========================================

  /**
   * Baseline quiz template
   */
  baselineQuiz: () => ['onboarding', 'baselineQuiz'],

  /**
   * All plan templates
   */
  allPlanTemplates: () => ['planTemplates', 'all'],

  /**
   * Plan template by ID
   * @param {string} id - Plan template ID
   */
  planTemplate: (id) => ['planTemplate', id],

  // ========================================
  // SUBSCRIPTION & TRIAL
  // ========================================

  /**
   * Trial status for a program
   * @param {string} programId - Program ID
   */
  trialStatus: (programId) => ['trialStatus', programId],

  /**
   * Subscription info (extracted from /api/me)
   */
  subscription: () => ['me', 'subscription'],
};

/**
 * Cache Invalidation Helper
 *
 * Use this helper to invalidate related queries after mutations
 *
 * Example:
 * ```javascript
 * import { queryClient } from '@tanstack/react-query';
 * import { invalidateAfter } from '../utils/cacheKeys';
 *
 * // After completing a task
 * invalidateAfter.taskCompletion(queryClient, programId);
 * ```
 */
export const invalidateAfter = {
  /**
   * After completing a task
   * Invalidates: todayTasks, me (dashboard)
   */
  taskCompletion: (queryClient, programId) => {
    queryClient.invalidateQueries({ queryKey: CACHE_KEYS.todayTasks(programId) });
    queryClient.invalidateQueries({ queryKey: CACHE_KEYS.me });
  },

  /**
   * After submitting a quiz
   * Invalidates: quizzes, badges, me (dashboard)
   */
  quizSubmission: (queryClient) => {
    queryClient.invalidateQueries({ queryKey: CACHE_KEYS.quizzes() });
    queryClient.invalidateQueries({ queryKey: CACHE_KEYS.badges.earned() });
    queryClient.invalidateQueries({ queryKey: CACHE_KEYS.me });
  },

  /**
   * After reporting a smoke event
   * Invalidates: streak, smokeHistory, me (dashboard)
   */
  smokeEvent: (queryClient, programId) => {
    queryClient.invalidateQueries({ queryKey: CACHE_KEYS.streak(programId) });
    queryClient.invalidateQueries({ queryKey: CACHE_KEYS.smokeHistory(programId) });
    queryClient.invalidateQueries({ queryKey: CACHE_KEYS.smokeStats(programId) });
    queryClient.invalidateQueries({ queryKey: CACHE_KEYS.me });
  },

  /**
   * After creating a program (enrollment)
   * Invalidates: me (dashboard), badges
   */
  programEnrollment: (queryClient) => {
    queryClient.invalidateQueries({ queryKey: CACHE_KEYS.me });
    queryClient.invalidateQueries({ queryKey: CACHE_KEYS.badges.earned() });
  },

  /**
   * After pausing/resuming/ending a program
   * Invalidates: me (dashboard), program details
   */
  programStatusChange: (queryClient, programId) => {
    queryClient.invalidateQueries({ queryKey: CACHE_KEYS.me });
    if (programId) {
      queryClient.invalidateQueries({ queryKey: CACHE_KEYS.program(programId) });
    }
  },
};

export default CACHE_KEYS;
