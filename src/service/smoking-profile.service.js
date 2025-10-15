/**
 * Smoking Profile Service
 * Quản lý hồ sơ hút thuốc và các lần cố gắng cai thuốc
 */

import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Smoking Profile Management
 */
export const smokingProfileService = {
  // ============================================
  // SMOKING PROFILE CRUD
  // ============================================

  /**
   * Lấy smoking profile của user
   * @returns {Promise<Object>} Smoking profile data
   */
  async getProfile() {
    try {
      const response = await api.get(BACKEND_API.smokingProfile.get);
      return response;
    } catch (error) {
      console.error('Error fetching smoking profile:', error);
      throw error;
    }
  },

  /**
   * Tạo smoking profile mới
   * @param {Object} profileData
   * @param {number} profileData.cigarettesPerDay - Số điếu thuốc/ngày
   * @param {number} profileData.yearsSmoked - Số năm đã hút
   * @param {number} profileData.pricePerPack - Giá 1 gói thuốc (VND)
   * @param {number} profileData.cigarettesPerPack - Số điếu/gói (thường là 20)
   * @param {string} profileData.startSmokingDate - Ngày bắt đầu hút (YYYY-MM-DD)
   * @param {string[]} profileData.triggers - Các yếu tố kích thích hút thuốc
   * @param {string} profileData.motivationToQuit - Lý do muốn cai thuốc
   * @returns {Promise<Object>} Created smoking profile
   */
  async createProfile(profileData) {
    try {
      const response = await api.post(BACKEND_API.smokingProfile.create, profileData);
      return response;
    } catch (error) {
      console.error('Error creating smoking profile:', error);
      throw error;
    }
  },

  /**
   * Cập nhật smoking profile
   * @param {Object} profileData - Dữ liệu cần update
   * @returns {Promise<Object>} Updated smoking profile
   */
  async updateProfile(profileData) {
    try {
      const response = await api.put(BACKEND_API.smokingProfile.update, profileData);
      return response;
    } catch (error) {
      console.error('Error updating smoking profile:', error);
      throw error;
    }
  },

  /**
   * Xóa smoking profile
   * @returns {Promise<Object>} Delete result
   */
  async deleteProfile() {
    try {
      const response = await api.delete(BACKEND_API.smokingProfile.delete);
      return response;
    } catch (error) {
      console.error('Error deleting smoking profile:', error);
      throw error;
    }
  },

  // ============================================
  // QUIT ATTEMPTS
  // ============================================

  /**
   * Lấy danh sách các lần cố gắng cai thuốc
   * @param {Object} params
   * @param {number} params.page - Trang hiện tại
   * @param {number} params.limit - Số lượng mỗi trang
   * @returns {Promise<Object>} List of quit attempts
   */
  async getQuitAttempts(params = {}) {
    try {
      const response = await api.get(BACKEND_API.smokingProfile.quitAttempts, { params });
      return response;
    } catch (error) {
      console.error('Error fetching quit attempts:', error);
      throw error;
    }
  },

  /**
   * Lấy lần cai thuốc hiện tại (đang active)
   * @returns {Promise<Object>} Current quit attempt
   */
  async getCurrentQuitAttempt() {
    try {
      const response = await api.get(BACKEND_API.smokingProfile.currentAttempt);
      return response;
    } catch (error) {
      console.error('Error fetching current quit attempt:', error);
      throw error;
    }
  },

  /**
   * Bắt đầu cai thuốc mới
   * @param {Object} quitData
   * @param {string} quitData.quitDate - Ngày bắt đầu cai (YYYY-MM-DD)
   * @param {string} quitData.method - Phương pháp cai (cold_turkey/gradual/nicotine_replacement/medication)
   * @param {string[]} quitData.goals - Mục tiêu cai thuốc
   * @param {string} quitData.notes - Ghi chú
   * @returns {Promise<Object>} New quit attempt
   */
  async startQuit(quitData) {
    try {
      const response = await api.post(BACKEND_API.smokingProfile.startQuit, quitData);
      return response;
    } catch (error) {
      console.error('Error starting quit attempt:', error);
      throw error;
    }
  },

  /**
   * Kết thúc lần cai thuốc
   * @param {string} attemptId - ID của quit attempt
   * @param {Object} endData
   * @param {string} endData.endDate - Ngày kết thúc
   * @param {boolean} endData.successful - Thành công hay không
   * @param {string} endData.notes - Ghi chú về kết quả
   * @returns {Promise<Object>} Updated quit attempt
   */
  async endQuit(attemptId, endData) {
    try {
      const response = await api.put(
        BACKEND_API.smokingProfile.endQuit(attemptId),
        endData
      );
      return response;
    } catch (error) {
      console.error('Error ending quit attempt:', error);
      throw error;
    }
  },

  // ============================================
  // CALCULATIONS & STATISTICS
  // ============================================

  /**
   * Tính toán tiết kiệm được (tiền & sức khỏe)
   * @returns {Promise<Object>} Savings calculation
   */
  async calculateSavings() {
    try {
      const profile = await this.getProfile();
      const currentAttempt = await this.getCurrentQuitAttempt();

      if (!currentAttempt) {
        return {
          daysQuit: 0,
          moneySaved: 0,
          cigarettesAvoided: 0,
          lifeRegained: 0,
        };
      }

      const quitDate = new Date(currentAttempt.quitDate);
      const today = new Date();
      const daysQuit = Math.floor((today - quitDate) / (1000 * 60 * 60 * 24));

      const cigarettesAvoided = daysQuit * profile.cigarettesPerDay;
      const packsAvoided = cigarettesAvoided / profile.cigarettesPerPack;
      const moneySaved = packsAvoided * profile.pricePerPack;

      // Mỗi điếu thuốc làm giảm tuổi thọ khoảng 11 phút
      const minutesRegained = cigarettesAvoided * 11;
      const hoursRegained = minutesRegained / 60;

      return {
        daysQuit,
        moneySaved: Math.round(moneySaved),
        cigarettesAvoided: Math.round(cigarettesAvoided),
        lifeRegained: {
          minutes: minutesRegained,
          hours: Math.round(hoursRegained * 10) / 10,
          days: Math.round((hoursRegained / 24) * 10) / 10,
        },
      };
    } catch (error) {
      console.error('Error calculating savings:', error);
      throw error;
    }
  },

  /**
   * Lấy thống kê quit attempts
   * @returns {Promise<Object>} Quit attempts statistics
   */
  async getQuitStats() {
    try {
      const attempts = await this.getQuitAttempts();
      
      const totalAttempts = attempts.length;
      const successfulAttempts = attempts.filter(a => a.successful).length;
      const failedAttempts = attempts.filter(a => !a.successful && a.endDate).length;
      const activeAttempts = attempts.filter(a => !a.endDate).length;

      // Tính thời gian trung bình của các lần cai
      const completedAttempts = attempts.filter(a => a.endDate);
      let avgDuration = 0;
      
      if (completedAttempts.length > 0) {
        const totalDays = completedAttempts.reduce((sum, attempt) => {
          const start = new Date(attempt.quitDate);
          const end = new Date(attempt.endDate);
          const days = Math.floor((end - start) / (1000 * 60 * 60 * 24));
          return sum + days;
        }, 0);
        avgDuration = Math.round(totalDays / completedAttempts.length);
      }

      return {
        totalAttempts,
        successfulAttempts,
        failedAttempts,
        activeAttempts,
        successRate: totalAttempts > 0 ? (successfulAttempts / totalAttempts) * 100 : 0,
        avgDuration,
      };
    } catch (error) {
      console.error('Error fetching quit stats:', error);
      throw error;
    }
  },
};

// Export default
export default smokingProfileService;
