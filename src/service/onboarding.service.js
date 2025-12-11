import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Onboarding Service
 *
 * Handles baseline assessment quiz for new users.
 * The baseline quiz evaluates addiction level and recommends
 * an appropriate smoking cessation plan.
 */

export const onboardingService = {
  /**
   * Get baseline quiz questions
   *
   * GET /api/onboarding/baseline/quiz
   *
   * @returns {Promise<Object>} Quiz data
   * @returns {null} return.attemptId - Always null (no attempt created yet)
   * @returns {string} return.templateId - Template ID (save this for submission)
   * @returns {number} return.version - Quiz version
   * @returns {Array} return.questions - Array of questions
   *
   * @example
   * const quiz = await onboardingService.getBaselineQuiz();
   * // {
   * //   attemptId: null,
   * //   templateId: 'uuid-template',
   * //   version: 1,
   * //   questions: [
   * //     {
   * //       questionNo: 1,
   * //       questionText: 'Bạn hút điếu thuốc đầu tiên khi nào?',
   * //       choices: {
   * //         A: 'Trong vòng 5 phút',
   * //         B: 'Sau 30 phút'
   * //       }
   * //     }
   * //   ]
   * // }
   */
  async getBaselineQuiz() {
    try {
      const response = await api.get(BACKEND_API.program.onboarding.baselineQuiz);
      return response;
    } catch (error) {
      console.error('[Onboarding Service] Error fetching baseline quiz:', error);
      throw error;
    }
  },

  /**
   * Submit baseline quiz answers
   *
   * POST /api/onboarding/baseline
   *
   * Server calculates addiction level and recommends a plan template.
   *
   * @param {Object} data
   * @param {string} data.templateId - Template ID from getBaselineQuiz()
   * @param {Array} data.answers - Array of answers [{ q: 1, score: 3 }, ...]
   *
   * @returns {Promise<Object>} Assessment results
   * @returns {string} return.userId - User ID
   * @returns {number} return.baselineScore - Total score (0-10)
   * @returns {string} return.addictionLevel - HIGH | MEDIUM | LOW
   * @returns {string} return.recommendedTemplateId - Recommended plan template ID (SAVE THIS!)
   * @returns {string} return.recommendationReason - Explanation text
   *
   * @example
   * const result = await onboardingService.submitBaseline({
   *   templateId: 'uuid-from-quiz',
   *   answers: [
   *     { q: 1, score: 3 },
   *     { q: 2, score: 1 }
   *   ]
   * });
   * // {
   * //   userId: 'uuid',
   * //   baselineScore: 8,
   * //   addictionLevel: 'HIGH',
   * //   recommendedTemplateId: 'uuid-plan-template',
   * //   recommendationReason: 'Mức độ phụ thuộc cao, cần lộ trình giảm dần...'
   * // }
   */
  async submitBaseline(data) {
    try {
      console.log('[Onboarding Service] Submitting baseline with data:', JSON.stringify(data, null, 2));
      const response = await api.post(BACKEND_API.program.onboarding.submitBaseline, data);
      console.log('[Onboarding Service] Baseline submitted, recommendation:', response);
      return response;
    } catch (error) {
      console.error('[Onboarding Service] Error submitting baseline:', error);
      console.error('[Onboarding Service] Error response:', error.response?.data);
      throw error;
    }
  },
};

export default onboardingService;
