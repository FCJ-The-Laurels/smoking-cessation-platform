/**
 * Goals Service
 * Quản lý mục tiêu cai thuốc và tracking tiến độ
 */

import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Goals Management
 */
export const goalsService = {
  // ============================================
  // GOALS CRUD
  // ============================================

  /**
   * Lấy danh sách goals
   * @param {Object} params
   * @param {string} params.status - Filter theo status (active/completed/all)
   * @param {number} params.page - Trang hiện tại
   * @param {number} params.limit - Số lượng mỗi trang
   * @returns {Promise<Array>} List of goals
   */
  async getList(params = {}) {
    try {
      const response = await api.get(BACKEND_API.goals.list, { params });
      return response;
    } catch (error) {
      console.error('Error fetching goals list:', error);
      throw error;
    }
  },

  /**
   * Lấy chi tiết một goal
   * @param {string} id - ID của goal
   * @returns {Promise<Object>} Goal details
   */
  async getById(id) {
    try {
      const response = await api.get(BACKEND_API.goals.get(id));
      return response;
    } catch (error) {
      console.error('Error fetching goal:', error);
      throw error;
    }
  },

  /**
   * Tạo goal mới
   * @param {Object} goalData
   * @param {string} goalData.title - Tiêu đề mục tiêu
   * @param {string} goalData.description - Mô tả chi tiết
   * @param {string} goalData.category - Danh mục (health/financial/social/personal)
   * @param {string} goalData.targetDate - Ngày hoàn thành dự kiến (YYYY-MM-DD)
   * @param {number} goalData.targetValue - Giá trị mục tiêu
   * @param {number} goalData.currentValue - Giá trị hiện tại
   * @param {string} goalData.unit - Đơn vị đo (days/cigarettes/vnd/etc)
   * @param {string} goalData.priority - Mức độ ưu tiên (high/medium/low)
   * @returns {Promise<Object>} Created goal
   */
  async create(goalData) {
    try {
      const response = await api.post(BACKEND_API.goals.create, {
        ...goalData,
        status: 'active',
        createdAt: new Date().toISOString(),
      });
      return response;
    } catch (error) {
      console.error('Error creating goal:', error);
      throw error;
    }
  },

  /**
   * Cập nhật goal
   * @param {string} id - ID của goal
   * @param {Object} goalData - Dữ liệu cần update
   * @returns {Promise<Object>} Updated goal
   */
  async update(id, goalData) {
    try {
      const response = await api.put(BACKEND_API.goals.update(id), goalData);
      return response;
    } catch (error) {
      console.error('Error updating goal:', error);
      throw error;
    }
  },

  /**
   * Xóa goal
   * @param {string} id - ID của goal
   * @returns {Promise<Object>} Delete result
   */
  async delete(id) {
    try {
      const response = await api.delete(BACKEND_API.goals.delete(id));
      return response;
    } catch (error) {
      console.error('Error deleting goal:', error);
      throw error;
    }
  },

  // ============================================
  // GOAL PROGRESS
  // ============================================

  /**
   * Cập nhật tiến độ goal
   * @param {string} id - ID của goal
   * @param {number} currentValue - Giá trị hiện tại
   * @param {string} notes - Ghi chú
   * @returns {Promise<Object>} Updated goal progress
   */
  async updateProgress(id, currentValue, notes = '') {
    try {
      const response = await api.put(BACKEND_API.goals.updateProgress(id), {
        currentValue,
        notes,
        updatedAt: new Date().toISOString(),
      });
      return response;
    } catch (error) {
      console.error('Error updating goal progress:', error);
      throw error;
    }
  },

  /**
   * Đánh dấu goal là hoàn thành
   * @param {string} id - ID của goal
   * @param {string} notes - Ghi chú về việc hoàn thành
   * @returns {Promise<Object>} Completed goal
   */
  async complete(id, notes = '') {
    try {
      const response = await api.put(BACKEND_API.goals.complete(id), {
        status: 'completed',
        completedAt: new Date().toISOString(),
        notes,
      });
      return response;
    } catch (error) {
      console.error('Error completing goal:', error);
      throw error;
    }
  },

  // ============================================
  // GOALS STATISTICS
  // ============================================

  /**
   * Lấy thống kê goals
   * @returns {Promise<Object>} Goals statistics
   */
  async getStats() {
    try {
      const response = await api.get(BACKEND_API.goals.stats);
      return response;
    } catch (error) {
      console.error('Error fetching goals stats:', error);
      throw error;
    }
  },

  /**
   * Lấy danh sách goals đang active
   * @returns {Promise<Array>} Active goals
   */
  async getActive() {
    try {
      const response = await api.get(BACKEND_API.goals.active);
      return response;
    } catch (error) {
      console.error('Error fetching active goals:', error);
      throw error;
    }
  },

  /**
   * Lấy danh sách goals đã hoàn thành
   * @param {Object} params - Query parameters
   * @returns {Promise<Array>} Completed goals
   */
  async getCompleted(params = {}) {
    try {
      const response = await api.get(BACKEND_API.goals.completed, { params });
      return response;
    } catch (error) {
      console.error('Error fetching completed goals:', error);
      throw error;
    }
  },

  /**
   * Tính % hoàn thành của một goal
   * @param {Object} goal - Goal object
   * @returns {number} Completion percentage (0-100)
   */
  calculateProgress(goal) {
    if (!goal.targetValue || goal.targetValue === 0) return 0;
    const percentage = (goal.currentValue / goal.targetValue) * 100;
    return Math.min(Math.round(percentage), 100);
  },

  /**
   * Kiểm tra goal có quá hạn không
   * @param {Object} goal - Goal object
   * @returns {boolean} True if overdue
   */
  isOverdue(goal) {
    if (!goal.targetDate || goal.status === 'completed') return false;
    const targetDate = new Date(goal.targetDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return targetDate < today;
  },

  /**
   * Tính số ngày còn lại
   * @param {Object} goal - Goal object
   * @returns {number} Days remaining (negative if overdue)
   */
  daysRemaining(goal) {
    if (!goal.targetDate) return null;
    const targetDate = new Date(goal.targetDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  },

  // ============================================
  // PREDEFINED GOALS TEMPLATES
  // ============================================

  /**
   * Lấy danh sách goal templates
   * @returns {Array} Goal templates
   */
  getGoalTemplates() {
    return [
      {
        title: 'Không hút thuốc trong 24 giờ',
        description: 'Mục tiêu ngắn hạn: Trải qua một ngày hoàn toàn không hút thuốc',
        category: 'health',
        targetValue: 1,
        unit: 'days',
        priority: 'high',
        icon: '🎯',
      },
      {
        title: 'Cai thuốc 7 ngày',
        description: 'Hoàn thành một tuần không hút thuốc lá',
        category: 'health',
        targetValue: 7,
        unit: 'days',
        priority: 'high',
        icon: '📅',
      },
      {
        title: 'Cai thuốc 30 ngày',
        description: 'Hoàn thành một tháng không hút thuốc - một cột mốc quan trọng',
        category: 'health',
        targetValue: 30,
        unit: 'days',
        priority: 'high',
        icon: '🏆',
      },
      {
        title: 'Tiết kiệm 1 triệu đồng',
        description: 'Tiết kiệm được 1,000,000 VNĐ từ việc không mua thuốc',
        category: 'financial',
        targetValue: 1000000,
        unit: 'vnd',
        priority: 'medium',
        icon: '💰',
      },
      {
        title: 'Chạy bộ 5km',
        description: 'Cải thiện sức khỏe: Có thể chạy bộ 5km liên tục',
        category: 'health',
        targetValue: 5,
        unit: 'km',
        priority: 'medium',
        icon: '🏃',
      },
      {
        title: 'Giảm 50% số lần thèm thuốc',
        description: 'Giảm số lần thèm thuốc xuống còn 50% so với ban đầu',
        category: 'personal',
        targetValue: 50,
        unit: 'percent',
        priority: 'medium',
        icon: '📉',
      },
      {
        title: 'Chia sẻ kinh nghiệm với 10 người',
        description: 'Truyền cảm hứng cho người khác bằng cách chia sẻ hành trình của bạn',
        category: 'social',
        targetValue: 10,
        unit: 'people',
        priority: 'low',
        icon: '👥',
      },
      {
        title: 'Viết nhật ký 30 ngày liên tiếp',
        description: 'Duy trì thói quen viết nhật ký mỗi ngày',
        category: 'personal',
        targetValue: 30,
        unit: 'days',
        priority: 'medium',
        icon: '📝',
      },
    ];
  },

  /**
   * Tạo goal từ template
   * @param {Object} template - Goal template
   * @param {number} daysToComplete - Số ngày để hoàn thành
   * @returns {Promise<Object>} Created goal
   */
  async createFromTemplate(template, daysToComplete = 30) {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + daysToComplete);

    return this.create({
      ...template,
      targetDate: targetDate.toISOString().split('T')[0],
      currentValue: 0,
    });
  },

  // ============================================
  // SMART GOALS HELPER
  // ============================================

  /**
   * Validate goal theo SMART criteria
   * @param {Object} goal - Goal object
   * @returns {Object} Validation result
   */
  validateSMARTGoal(goal) {
    const errors = [];
    const warnings = [];

    // Specific - Cụ thể
    if (!goal.title || goal.title.length < 10) {
      errors.push('Mục tiêu chưa đủ cụ thể. Hãy mô tả rõ ràng hơn.');
    }

    // Measurable - Đo lường được
    if (!goal.targetValue || !goal.unit) {
      errors.push('Mục tiêu cần có giá trị và đơn vị đo lường cụ thể.');
    }

    // Achievable - Khả thi
    if (goal.targetValue && goal.targetValue > 1000000000) {
      warnings.push('Mục tiêu có vẻ quá cao, hãy chia nhỏ ra.');
    }

    // Relevant - Liên quan
    if (!goal.category) {
      errors.push('Hãy chọn danh mục phù hợp cho mục tiêu.');
    }

    // Time-bound - Có thời hạn
    if (!goal.targetDate) {
      errors.push('Mục tiêu cần có thời hạn hoàn thành cụ thể.');
    } else {
      const daysToTarget = this.daysRemaining({ targetDate: goal.targetDate });
      if (daysToTarget < 0) {
        errors.push('Ngày hoàn thành không được ở quá khứ.');
      }
      if (daysToTarget > 365) {
        warnings.push('Mục tiêu dài hạn. Hãy cân nhắc chia thành các mục tiêu nhỏ hơn.');
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  },
};

// Export default
export default goalsService;
