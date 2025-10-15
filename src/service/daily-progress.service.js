/**
 * Daily Progress Service
 * Quản lý tiến độ hàng ngày và tracking cravings
 */

import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Daily Progress Management
 */
export const dailyProgressService = {
  // ============================================
  // DAILY PROGRESS CRUD
  // ============================================

  /**
   * Lấy danh sách daily progress
   * @param {Object} params
   * @param {number} params.page - Trang hiện tại
   * @param {number} params.limit - Số lượng mỗi trang
   * @param {string} params.startDate - Ngày bắt đầu (YYYY-MM-DD)
   * @param {string} params.endDate - Ngày kết thúc (YYYY-MM-DD)
   * @returns {Promise<Array>} List of daily progress
   */
  async getList(params = {}) {
    try {
      const response = await api.get(BACKEND_API.dailyProgress.list, { params });
      return response;
    } catch (error) {
      console.error('Error fetching daily progress list:', error);
      throw error;
    }
  },

  /**
   * Lấy progress của một ngày cụ thể
   * @param {string} date - Ngày cần lấy (YYYY-MM-DD)
   * @returns {Promise<Object>} Daily progress data
   */
  async getByDate(date) {
    try {
      const response = await api.get(BACKEND_API.dailyProgress.getByDate(date));
      return response;
    } catch (error) {
      console.error('Error fetching progress by date:', error);
      throw error;
    }
  },

  /**
   * Lấy progress của hôm nay
   * @returns {Promise<Object>} Today's progress
   */
  async getToday() {
    const today = new Date().toISOString().split('T')[0];
    return this.getByDate(today);
  },

  /**
   * Tạo daily progress mới
   * @param {Object} progressData
   * @param {string} progressData.date - Ngày (YYYY-MM-DD)
   * @param {number} progressData.cigarettesSmoked - Số điếu đã hút
   * @param {number} progressData.moodRating - Đánh giá tâm trạng (1-10)
   * @param {number} progressData.stressLevel - Mức độ stress (1-10)
   * @param {number} progressData.cravingIntensity - Cường độ thèm thuốc (1-10)
   * @param {string} progressData.notes - Ghi chú
   * @param {boolean} progressData.exercised - Có tập thể dục không
   * @param {number} progressData.waterIntake - Lượng nước uống (ml)
   * @returns {Promise<Object>} Created progress
   */
  async create(progressData) {
    try {
      const response = await api.post(BACKEND_API.dailyProgress.create, progressData);
      return response;
    } catch (error) {
      console.error('Error creating daily progress:', error);
      throw error;
    }
  },

  /**
   * Cập nhật daily progress
   * @param {string} id - ID của progress
   * @param {Object} progressData - Dữ liệu cần update
   * @returns {Promise<Object>} Updated progress
   */
  async update(id, progressData) {
    try {
      const response = await api.put(BACKEND_API.dailyProgress.update(id), progressData);
      return response;
    } catch (error) {
      console.error('Error updating daily progress:', error);
      throw error;
    }
  },

  /**
   * Xóa daily progress
   * @param {string} id - ID của progress
   * @returns {Promise<Object>} Delete result
   */
  async delete(id) {
    try {
      const response = await api.delete(BACKEND_API.dailyProgress.delete(id));
      return response;
    } catch (error) {
      console.error('Error deleting daily progress:', error);
      throw error;
    }
  },

  // ============================================
  // STATISTICS & CHARTS
  // ============================================

  /**
   * Lấy tổng quan thống kê
   * @returns {Promise<Object>} Summary statistics
   */
  async getSummary() {
    try {
      const response = await api.get(BACKEND_API.dailyProgress.summary);
      return response;
    } catch (error) {
      console.error('Error fetching summary:', error);
      throw error;
    }
  },

  /**
   * Lấy dữ liệu cho biểu đồ
   * @param {string} period - Khoảng thời gian (week/month/year)
   * @returns {Promise<Object>} Chart data
   */
  async getChartData(period = 'week') {
    try {
      const response = await api.get(BACKEND_API.dailyProgress.chart(period));
      return response;
    } catch (error) {
      console.error('Error fetching chart data:', error);
      throw error;
    }
  },

  /**
   * Tính toán streak (số ngày liên tiếp không hút thuốc)
   * @returns {Promise<Object>} Streak information
   */
  async calculateStreak() {
    try {
      const progressList = await this.getList({
        limit: 100,
        startDate: new Date(Date.now() - 100 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split('T')[0],
      });

      let currentStreak = 0;
      let longestStreak = 0;
      let tempStreak = 0;

      // Sắp xếp theo ngày giảm dần
      const sortedProgress = progressList.sort((a, b) => 
        new Date(b.date) - new Date(a.date)
      );

      for (let i = 0; i < sortedProgress.length; i++) {
        if (sortedProgress[i].cigarettesSmoked === 0) {
          tempStreak++;
          if (i === 0) currentStreak = tempStreak;
          longestStreak = Math.max(longestStreak, tempStreak);
        } else {
          if (i === 0) currentStreak = 0;
          tempStreak = 0;
        }
      }

      return {
        currentStreak,
        longestStreak,
        lastUpdate: sortedProgress[0]?.date || null,
      };
    } catch (error) {
      console.error('Error calculating streak:', error);
      throw error;
    }
  },

  // ============================================
  // CRAVINGS TRACKING
  // ============================================

  /**
   * Ghi lại một lần thèm thuốc
   * @param {Object} cravingData
   * @param {number} cravingData.intensity - Cường độ thèm (1-10)
   * @param {string} cravingData.trigger - Nguyên nhân kích thích
   * @param {string} cravingData.location - Địa điểm
   * @param {string} cravingData.activity - Hoạt động đang làm
   * @param {string} cravingData.copingStrategy - Cách đối phó
   * @param {boolean} cravingData.resisted - Có chống lại được không
   * @param {string} cravingData.notes - Ghi chú
   * @returns {Promise<Object>} Logged craving
   */
  async logCraving(cravingData) {
    try {
      const response = await api.post(BACKEND_API.dailyProgress.logCraving, {
        ...cravingData,
        timestamp: new Date().toISOString(),
      });
      return response;
    } catch (error) {
      console.error('Error logging craving:', error);
      throw error;
    }
  },

  /**
   * Lấy lịch sử cravings
   * @param {Object} params
   * @param {number} params.page - Trang
   * @param {number} params.limit - Số lượng
   * @param {string} params.startDate - Ngày bắt đầu
   * @param {string} params.endDate - Ngày kết thúc
   * @returns {Promise<Array>} Cravings history
   */
  async getCravingsHistory(params = {}) {
    try {
      const response = await api.get(BACKEND_API.dailyProgress.cravingsHistory, { params });
      return response;
    } catch (error) {
      console.error('Error fetching cravings history:', error);
      throw error;
    }
  },

  /**
   * Phân tích patterns của cravings
   * @returns {Promise<Object>} Cravings analysis
   */
  async analyzeCravings() {
    try {
      const cravings = await this.getCravingsHistory({ limit: 100 });

      // Phân tích triggers phổ biến nhất
      const triggerCount = {};
      const locationCount = {};
      const timeOfDayCount = { morning: 0, afternoon: 0, evening: 0, night: 0 };

      cravings.forEach(craving => {
        // Count triggers
        if (craving.trigger) {
          triggerCount[craving.trigger] = (triggerCount[craving.trigger] || 0) + 1;
        }

        // Count locations
        if (craving.location) {
          locationCount[craving.location] = (locationCount[craving.location] || 0) + 1;
        }

        // Count time of day
        const hour = new Date(craving.timestamp).getHours();
        if (hour >= 6 && hour < 12) timeOfDayCount.morning++;
        else if (hour >= 12 && hour < 18) timeOfDayCount.afternoon++;
        else if (hour >= 18 && hour < 22) timeOfDayCount.evening++;
        else timeOfDayCount.night++;
      });

      // Tính success rate
      const totalCravings = cravings.length;
      const resistedCravings = cravings.filter(c => c.resisted).length;
      const successRate = totalCravings > 0 ? (resistedCravings / totalCravings) * 100 : 0;

      // Tính average intensity
      const totalIntensity = cravings.reduce((sum, c) => sum + c.intensity, 0);
      const avgIntensity = totalCravings > 0 ? totalIntensity / totalCravings : 0;

      return {
        totalCravings,
        resistedCravings,
        successRate: Math.round(successRate * 10) / 10,
        avgIntensity: Math.round(avgIntensity * 10) / 10,
        mostCommonTriggers: Object.entries(triggerCount)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([trigger, count]) => ({ trigger, count })),
        mostCommonLocations: Object.entries(locationCount)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([location, count]) => ({ location, count })),
        timeOfDay: timeOfDayCount,
      };
    } catch (error) {
      console.error('Error analyzing cravings:', error);
      throw error;
    }
  },

  // ============================================
  // QUICK ACTIONS
  // ============================================

  /**
   * Quick log - Ghi nhanh số điếu hút hôm nay
   * @param {number} count - Số điếu đã hút
   * @returns {Promise<Object>} Updated progress
   */
  async quickLogCigarettes(count) {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      // Thử lấy progress hôm nay
      let todayProgress;
      try {
        todayProgress = await this.getToday();
      } catch (e) {
        // Nếu chưa có, tạo mới
        todayProgress = null;
      }

      if (todayProgress) {
        return this.update(todayProgress.id, {
          cigarettesSmoked: count,
        });
      } else {
        return this.create({
          date: today,
          cigarettesSmoked: count,
        });
      }
    } catch (error) {
      console.error('Error quick logging cigarettes:', error);
      throw error;
    }
  },

  /**
   * Quick mood update
   * @param {number} moodRating - Đánh giá tâm trạng (1-10)
   * @returns {Promise<Object>} Updated progress
   */
  async quickUpdateMood(moodRating) {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      let todayProgress;
      try {
        todayProgress = await this.getToday();
      } catch (e) {
        todayProgress = null;
      }

      if (todayProgress) {
        return this.update(todayProgress.id, { moodRating });
      } else {
        return this.create({
          date: today,
          moodRating,
        });
      }
    } catch (error) {
      console.error('Error updating mood:', error);
      throw error;
    }
  },
};

// Export default
export default dailyProgressService;
