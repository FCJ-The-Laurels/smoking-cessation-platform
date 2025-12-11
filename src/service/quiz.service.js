import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Quiz Service
 *
 * Handles quiz operations:
 * - Get quiz list (due quizzes)
 * - Open quiz (get questions)
 * - Save answer (auto-save)
 * - Submit quiz (get results + badge checks)
 *
 * API Documentation: API_PROCESS_DOCUMENTATION.md - Flow 5
 */

const quizService = {
  /**
   * Get list of quizzes that need to be completed
   *
   * GET /v1/me/quizzes
   *
   * @returns {Promise<Array>} List of due quizzes
   *
   * Response format (wrapped):
   * {
   *   success: true,
   *   data: [
   *     {
   *       templateId: "uuid",
   *       templateName: "Check-in Week 1",
   *       isDue: true,
   *       isOverdue: false
   *     }
   *   ],
   *   count: 1
   * }
   */
  async getQuizList() {
    try {
      const response = await api.get(BACKEND_API.program.quiz.list);
      // Handle response wrapper: { success, data, count }
      if (response && typeof response === 'object' && 'data' in response) {
        return response.data || [];
      }
      // Fallback: return response directly if no wrapper
      return Array.isArray(response) ? response : [];
    } catch (error) {
      console.error('Error fetching quiz list:', error);
      throw error;
    }
  },

  /**
   * Open a quiz to get questions
   *
   * POST /v1/me/quizzes/{templateId}/open
   *
   * @param {string} templateId - Quiz template ID
   * @returns {Promise<Object>} Quiz attempt with questions
   *
   * Response format (wrapped):
   * {
   *   success: true,
   *   data: {
   *     attemptId: "uuid",
   *     templateId: "uuid",
   *     version: 1,
   *     questions: [
   *       {
   *         questionNo: 1,
   *         text: "How many times did you experience cravings today?",
   *         choices: { "A": "0-2 times", "B": "3-5 times", ... }
   *       }
   *     ]
   *   }
   * }
   */
  async openQuiz(templateId) {
    try {
      const response = await api.post(BACKEND_API.program.quiz.open(templateId));
      // Handle response wrapper: { success, data }
      if (response && typeof response === 'object' && 'data' in response) {
        return response.data;
      }
      // Fallback: return response directly if no wrapper
      return response;
    } catch (error) {
      console.error('Error opening quiz:', error);
      throw error;
    }
  },

  /**
   * Save answer to a question (auto-save)
   *
   * PUT /v1/me/quizzes/{attemptId}/answer
   * Body: { questionNo, answer }
   *
   * @param {string} attemptId - Quiz attempt ID
   * @param {number} questionNo - Question number (not questionId)
   * @param {string|number} answer - User's answer (choice code or value)
   * @returns {Promise<Object>} Save confirmation
   *
   * Answer format:
   * - SINGLE_CHOICE: "A" or choice code
   * - MULTIPLE_CHOICE: ["A", "B"] or array of choice codes
   * - TEXT: "User's free text"
   * - RATING: 7 (number 1-10)
   */
  async saveAnswer(attemptId, questionNo, answer) {
    try {
      // Backend expects questionNo (Integer) and answer (numeric for scoring).
      const normalizeAnswer = (ans) => {
        const letterMap = { A: 1, B: 2, C: 3, D: 4, E: 5 };
        if (Array.isArray(ans)) {
          return ans.map((item) => normalizeAnswer(item));
        }
        if (typeof ans === 'number') return ans;
        if (typeof ans === 'string') {
          const trimmed = ans.trim();
          const parsed = Number.parseInt(trimmed, 10);
          if (!Number.isNaN(parsed)) return parsed;
          const upper = trimmed.toUpperCase();
          if (letterMap[upper]) return letterMap[upper];
        }
        return ans; // fallback
      };

      const payload = {
        questionNo,
        answer: normalizeAnswer(answer),
      };

      const response = await api.put(
        BACKEND_API.program.quiz.saveAnswer(attemptId),
        payload
      );
      // Handle response wrapper: { success, message }
      if (response && typeof response === 'object' && 'success' in response) {
        return response;
      }
      return response;
    } catch (error) {
      console.error('Error saving answer:', error);
      throw error;
    }
  },

  /**
   * Submit quiz for grading
   *
   * POST /v1/me/quizzes/{attemptId}/submit
   *
   * @param {string} attemptId - Quiz attempt ID
   * @returns {Promise<Object>} Quiz results with badge info
   *
   * Response format (wrapped):
   * {
   *   success: true,
   *   data: {
   *     attemptId: "uuid",
   *     totalScore: 15,
   *     severity: "MODERATE",
   *     feedback: "Bạn đã làm rất tốt! Hãy tiếp tục phát huy.",
   *     earnedBadges: [
   *       { code: "QUIZ_MASTER_1", name: "Chuyên gia Quiz" }
   *     ]
   *   }
   * }
   *
   * Side effects:
   * - Auto-checks for Quiz Level badges (QUIZ_LV1, QUIZ_LV2, etc.)
   * - May unlock Knowledge badges
   */
  async submitQuiz(attemptId) {
    try {
      const response = await api.post(BACKEND_API.program.quiz.submit(attemptId));
      // Handle response wrapper: { success, data }
      let result = response;
      if (response && typeof response === 'object' && 'data' in response) {
        result = response.data;
      }
      
      // Map earnedBadges to newBadgesUnlocked for frontend compatibility
      if (result && result.earnedBadges) {
        result.newBadgesUnlocked = result.earnedBadges;
      }
      
      return result;
    } catch (error) {
      console.error('Error submitting quiz:', error);
      throw error;
    }
  },
};

export default quizService;
