/**
 * Health Metrics Service
 * Quản lý các chỉ số sức khỏe và recovery timeline
 */

import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Health Metrics Management
 */
export const healthMetricsService = {
  // ============================================
  // HEALTH METRICS CRUD
  // ============================================

  /**
   * Lấy danh sách health metrics
   * @param {Object} params
   * @param {number} params.page - Trang hiện tại
   * @param {number} params.limit - Số lượng mỗi trang
   * @param {string} params.startDate - Ngày bắt đầu
   * @param {string} params.endDate - Ngày kết thúc
   * @returns {Promise<Array>} List of health metrics
   */
  async getList(params = {}) {
    try {
      const response = await api.get(BACKEND_API.healthMetrics.list, { params });
      return response;
    } catch (error) {
      console.error('Error fetching health metrics list:', error);
      throw error;
    }
  },

  /**
   * Lấy chỉ số sức khỏe mới nhất
   * @returns {Promise<Object>} Latest health metrics
   */
  async getLatest() {
    try {
      const response = await api.get(BACKEND_API.healthMetrics.latest);
      return response;
    } catch (error) {
      console.error('Error fetching latest health metrics:', error);
      throw error;
    }
  },

  /**
   * Tạo health metrics mới
   * @param {Object} metricsData
   * @param {string} metricsData.date - Ngày đo (YYYY-MM-DD)
   * @param {string} metricsData.metricType - Loại chỉ số (heart_rate/blood_pressure/lung_capacity/weight)
   * @param {number} metricsData.value - Giá trị đo được
   * @param {string} metricsData.unit - Đơn vị (bpm/mmHg/L/kg)
   * @param {string} metricsData.notes - Ghi chú
   * @returns {Promise<Object>} Created health metrics
   */
  async create(metricsData) {
    try {
      const response = await api.post(BACKEND_API.healthMetrics.create, metricsData);
      return response;
    } catch (error) {
      console.error('Error creating health metrics:', error);
      throw error;
    }
  },

  /**
   * Cập nhật health metrics
   * @param {string} id - ID của metrics
   * @param {Object} metricsData - Dữ liệu cần update
   * @returns {Promise<Object>} Updated health metrics
   */
  async update(id, metricsData) {
    try {
      const response = await api.put(BACKEND_API.healthMetrics.update(id), metricsData);
      return response;
    } catch (error) {
      console.error('Error updating health metrics:', error);
      throw error;
    }
  },

  /**
   * Xóa health metrics
   * @param {string} id - ID của metrics
   * @returns {Promise<Object>} Delete result
   */
  async delete(id) {
    try {
      const response = await api.delete(BACKEND_API.healthMetrics.delete(id));
      return response;
    } catch (error) {
      console.error('Error deleting health metrics:', error);
      throw error;
    }
  },

  // ============================================
  // SPECIFIC METRICS
  // ============================================

  /**
   * Lấy metrics theo loại
   * @param {string} type - Loại metrics (heart_rate/blood_pressure/lung_capacity/weight)
   * @returns {Promise<Array>} Metrics of specific type
   */
  async getByType(type) {
    try {
      const response = await api.get(BACKEND_API.healthMetrics.getByType(type));
      return response;
    } catch (error) {
      console.error('Error fetching metrics by type:', error);
      throw error;
    }
  },

  /**
   * Lấy dữ liệu biểu đồ cho một loại metrics
   * @param {string} type - Loại metrics
   * @param {string} period - Khoảng thời gian (week/month/year)
   * @returns {Promise<Object>} Chart data
   */
  async getChartData(type, period = 'month') {
    try {
      const response = await api.get(BACKEND_API.healthMetrics.chart(type, period));
      return response;
    } catch (error) {
      console.error('Error fetching chart data:', error);
      throw error;
    }
  },

  // ============================================
  // RECOVERY TIMELINE
  // ============================================

  /**
   * Lấy recovery timeline (các mốc hồi phục sức khỏe)
   * @returns {Promise<Object>} Recovery timeline with milestones
   */
  async getRecoveryTimeline() {
    try {
      const response = await api.get(BACKEND_API.healthMetrics.recoveryTimeline);
      return response;
    } catch (error) {
      console.error('Error fetching recovery timeline:', error);
      throw error;
    }
  },

  /**
   * Lấy danh sách milestones (các mốc quan trọng)
   * @returns {Promise<Array>} List of health milestones
   */
  async getMilestones() {
    try {
      const response = await api.get(BACKEND_API.healthMetrics.milestones);
      return response;
    } catch (error) {
      console.error('Error fetching milestones:', error);
      throw error;
    }
  },

  /**
   * Tính toán health improvements (cải thiện sức khỏe)
   * Dựa trên WHO và các nghiên cứu về cai thuốc
   * @param {string} quitDate - Ngày bắt đầu cai thuốc
   * @returns {Object} Health improvements timeline
   */
  calculateHealthImprovements(quitDate) {
    const quit = new Date(quitDate);
    const now = new Date();
    const minutesSinceQuit = Math.floor((now - quit) / (1000 * 60));
    const hoursSinceQuit = Math.floor(minutesSinceQuit / 60);
    const daysSinceQuit = Math.floor(hoursSinceQuit / 24);
    const weeksSinceQuit = Math.floor(daysSinceQuit / 7);
    const monthsSinceQuit = Math.floor(daysSinceQuit / 30);
    const yearsSinceQuit = Math.floor(daysSinceQuit / 365);

    const improvements = [];

    // 20 phút
    if (minutesSinceQuit >= 20) {
      improvements.push({
        timeframe: '20 phút',
        title: 'Nhịp tim và huyết áp trở về bình thường',
        description: 'Nhịp tim và huyết áp bắt đầu giảm xuống mức bình thường.',
        achieved: true,
        icon: '❤️',
      });
    }

    // 12 giờ
    if (hoursSinceQuit >= 12) {
      improvements.push({
        timeframe: '12 giờ',
        title: 'Lượng CO trong máu giảm',
        description: 'Lượng carbon monoxide trong máu giảm về mức bình thường.',
        achieved: true,
        icon: '🫁',
      });
    }

    // 2 tuần - 3 tháng
    if (daysSinceQuit >= 14) {
      improvements.push({
        timeframe: '2 tuần - 3 tháng',
        title: 'Tuần hoàn và chức năng phổi cải thiện',
        description: 'Tuần hoàn máu được cải thiện, chức năng phổi tăng lên.',
        achieved: true,
        icon: '💪',
      });
    }

    // 1-9 tháng
    if (monthsSinceQuit >= 1) {
      improvements.push({
        timeframe: '1-9 tháng',
        title: 'Ho và khó thở giảm',
        description: 'Giảm ho, khó thở. Lông mao phổi hoạt động trở lại bình thường.',
        achieved: true,
        icon: '🌬️',
      });
    }

    // 1 năm
    if (yearsSinceQuit >= 1) {
      improvements.push({
        timeframe: '1 năm',
        title: 'Nguy cơ bệnh tim giảm 50%',
        description: 'Nguy cơ mắc bệnh tim mạch giảm một nửa so với người hút thuốc.',
        achieved: true,
        icon: '💓',
      });
    }

    // 5 năm
    if (yearsSinceQuit >= 5) {
      improvements.push({
        timeframe: '5 năm',
        title: 'Nguy cơ đột quỵ giảm',
        description: 'Nguy cơ đột quỵ giảm về mức như người không hút thuốc.',
        achieved: true,
        icon: '🧠',
      });
    }

    // 10 năm
    if (yearsSinceQuit >= 10) {
      improvements.push({
        timeframe: '10 năm',
        title: 'Nguy cơ ung thư phổi giảm 50%',
        description: 'Nguy cơ tử vong do ung thư phổi giảm một nửa.',
        achieved: true,
        icon: '🎗️',
      });
    }

    // 15 năm
    if (yearsSinceQuit >= 15) {
      improvements.push({
        timeframe: '15 năm',
        title: 'Nguy cơ bệnh tim như người không hút thuốc',
        description: 'Nguy cơ mắc bệnh tim mạch bằng với người không bao giờ hút thuốc.',
        achieved: true,
        icon: '🏆',
      });
    }

    // Thêm các milestone chưa đạt
    const upcomingMilestones = [
      { minutes: 20, title: 'Nhịp tim bình thường' },
      { hours: 12, title: 'CO trong máu giảm' },
      { days: 14, title: 'Tuần hoàn cải thiện' },
      { months: 1, title: 'Hô hấp tốt hơn' },
      { years: 1, title: 'Tim mạch khỏe hơn' },
      { years: 5, title: 'Nguy cơ đột quỵ giảm' },
      { years: 10, title: 'Nguy cơ ung thư giảm 50%' },
      { years: 15, title: 'Sức khỏe như người không hút thuốc' },
    ];

    return {
      daysSinceQuit,
      achieved: improvements,
      nextMilestone: this.getNextMilestone(quitDate),
      completionPercentage: (improvements.length / upcomingMilestones.length) * 100,
    };
  },

  /**
   * Lấy milestone tiếp theo
   * @param {string} quitDate - Ngày cai thuốc
   * @returns {Object|null} Next milestone info
   */
  getNextMilestone(quitDate) {
    const quit = new Date(quitDate);
    const now = new Date();
    const minutesSinceQuit = Math.floor((now - quit) / (1000 * 60));
    const hoursSinceQuit = Math.floor(minutesSinceQuit / 60);
    const daysSinceQuit = Math.floor(hoursSinceQuit / 24);
    const monthsSinceQuit = Math.floor(daysSinceQuit / 30);
    const yearsSinceQuit = Math.floor(daysSinceQuit / 365);

    const milestones = [
      { 
        time: 20, 
        unit: 'minutes', 
        title: 'Nhịp tim bình thường',
        description: 'Nhịp tim và huyết áp trở về mức bình thường' 
      },
      { 
        time: 12, 
        unit: 'hours', 
        title: 'CO trong máu giảm',
        description: 'Lượng carbon monoxide trong máu giảm về bình thường' 
      },
      { 
        time: 14, 
        unit: 'days', 
        title: 'Tuần hoàn cải thiện',
        description: 'Tuần hoàn máu và chức năng phổi được cải thiện' 
      },
      { 
        time: 30, 
        unit: 'days', 
        title: 'Hô hấp tốt hơn',
        description: 'Giảm ho và khó thở, phổi hoạt động tốt hơn' 
      },
      { 
        time: 1, 
        unit: 'years', 
        title: 'Nguy cơ tim mạch giảm 50%',
        description: 'Nguy cơ bệnh tim giảm một nửa' 
      },
      { 
        time: 5, 
        unit: 'years', 
        title: 'Nguy cơ đột quỵ giảm',
        description: 'Nguy cơ đột quỵ về mức người không hút thuốc' 
      },
      { 
        time: 10, 
        unit: 'years', 
        title: 'Nguy cơ ung thư giảm 50%',
        description: 'Nguy cơ ung thư phổi giảm một nửa' 
      },
      { 
        time: 15, 
        unit: 'years', 
        title: 'Sức khỏe hoàn toàn phục hồi',
        description: 'Sức khỏe như người không bao giờ hút thuốc' 
      },
    ];

    for (const milestone of milestones) {
      let achieved = false;
      
      switch (milestone.unit) {
        case 'minutes':
          achieved = minutesSinceQuit >= milestone.time;
          break;
        case 'hours':
          achieved = hoursSinceQuit >= milestone.time;
          break;
        case 'days':
          achieved = daysSinceQuit >= milestone.time;
          break;
        case 'months':
          achieved = monthsSinceQuit >= milestone.time;
          break;
        case 'years':
          achieved = yearsSinceQuit >= milestone.time;
          break;
      }

      if (!achieved) {
        return {
          ...milestone,
          timeRemaining: this.calculateTimeRemaining(quit, milestone),
        };
      }
    }

    return null; // Đã đạt tất cả milestones
  },

  /**
   * Tính thời gian còn lại đến milestone
   * @param {Date} quitDate - Ngày cai thuốc
   * @param {Object} milestone - Milestone info
   * @returns {string} Time remaining text
   */
  calculateTimeRemaining(quitDate, milestone) {
    let targetDate = new Date(quitDate);
    
    switch (milestone.unit) {
      case 'minutes':
        targetDate.setMinutes(targetDate.getMinutes() + milestone.time);
        break;
      case 'hours':
        targetDate.setHours(targetDate.getHours() + milestone.time);
        break;
      case 'days':
        targetDate.setDate(targetDate.getDate() + milestone.time);
        break;
      case 'months':
        targetDate.setMonth(targetDate.getMonth() + milestone.time);
        break;
      case 'years':
        targetDate.setFullYear(targetDate.getFullYear() + milestone.time);
        break;
    }

    const now = new Date();
    const diffMs = targetDate - now;
    
    if (diffMs <= 0) return 'Đã đạt!';

    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMinutes < 60) return `${diffMinutes} phút nữa`;
    if (diffHours < 24) return `${diffHours} giờ nữa`;
    if (diffDays < 30) return `${diffDays} ngày nữa`;
    
    const diffMonths = Math.floor(diffDays / 30);
    if (diffMonths < 12) return `${diffMonths} tháng nữa`;
    
    const diffYears = Math.floor(diffDays / 365);
    return `${diffYears} năm nữa`;
  },

  // ============================================
  // QUICK ACTIONS
  // ============================================

  /**
   * Ghi nhanh chỉ số nhịp tim
   * @param {number} heartRate - Nhịp tim (bpm)
   * @returns {Promise<Object>} Created metrics
   */
  async logHeartRate(heartRate) {
    const today = new Date().toISOString().split('T')[0];
    return this.create({
      date: today,
      metricType: 'heart_rate',
      value: heartRate,
      unit: 'bpm',
    });
  },

  /**
   * Ghi nhanh huyết áp
   * @param {number} systolic - Tâm thu
   * @param {number} diastolic - Tâm trương
   * @returns {Promise<Object>} Created metrics
   */
  async logBloodPressure(systolic, diastolic) {
    const today = new Date().toISOString().split('T')[0];
    return this.create({
      date: today,
      metricType: 'blood_pressure',
      value: systolic,
      unit: 'mmHg',
      notes: `${systolic}/${diastolic}`,
    });
  },

  /**
   * Ghi nhanh cân nặng
   * @param {number} weight - Cân nặng (kg)
   * @returns {Promise<Object>} Created metrics
   */
  async logWeight(weight) {
    const today = new Date().toISOString().split('T')[0];
    return this.create({
      date: today,
      metricType: 'weight',
      value: weight,
      unit: 'kg',
    });
  },
};

// Export default
export default healthMetricsService;
