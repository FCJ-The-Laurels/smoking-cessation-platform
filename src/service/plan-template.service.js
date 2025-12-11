import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Plan Template Service
 *
 * Handles plan template preview before enrollment.
 * Users can view plan details (duration, features) before committing.
 */

export const planTemplateService = {
  /**
   * Get all available plan templates
   *
   * GET /api/plan-templates
   *
   * @returns {Promise<Array>} Array of plan templates
   *
   * @example
   * const templates = await planTemplateService.getAllPlanTemplates();
   * // [
   * //   { id: 'uuid-1', name: 'Lộ trình 30 ngày', targetLevel: 'HIGH', ... },
   * //   { id: 'uuid-2', name: 'Lộ trình 60 ngày', targetLevel: 'MEDIUM', ... },
   * //   { id: 'uuid-3', name: 'Lộ trình 90 ngày', targetLevel: 'LOW', ... }
   * // ]
   */
  async getAllPlanTemplates() {
    try {
      const response = await api.get(`${BACKEND_API.program.onboarding.planTemplates}`);
      return response;
    } catch (error) {
      console.error('[Plan Template Service] Error fetching all templates:', error);
      throw error;
    }
  },

  /**
   * Get plan template details by ID
   *
   * GET /api/plan-templates/{id}
   *
   * @param {string} id - Plan template ID (from baseline recommendation)
   *
   * @returns {Promise<Object>} Plan template details
   * @returns {string} return.id - Template ID
   * @returns {string} return.name - Plan name (e.g., "30-Day Gradual Reduction")
   * @returns {number} return.duration - Duration in days
   * @returns {string} return.description - Plan description
   * @returns {Array} return.features - Key features list
   * @returns {string} return.targetLevel - Target addiction level (HIGH/MEDIUM/LOW)
   * @returns {number} return.successRate - Success rate percentage (optional)
   *
   * @example
   * const template = await planTemplateService.getPlanTemplate('uuid-plan-template');
   * // {
   * //   id: 'uuid',
   * //   name: 'Lộ trình 30 ngày',
   * //   duration: 30,
   * //   description: 'Giảm dần...',
   * //   features: ['Giảm dần', 'Hỗ trợ tâm lý', ...],
   * //   targetLevel: 'HIGH',
   * //   successRate: 75
   * // }
   */
  async getPlanTemplate(id) {
    try {
      const response = await api.get(BACKEND_API.program.onboarding.planTemplate(id));
      return response;
    } catch (error) {
      console.error('[Plan Template Service] Error fetching template:', error);
      throw error;
    }
  },
};

export default planTemplateService;
