/**
 * User Service
 * Quản lý các API calls liên quan đến user profile, info, preferences
 */

import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * User Profile Management
 */
export const userService = {
  // ============================================
  // BASIC PROFILE
  // ============================================

  /**
   * Lấy thông tin profile của user hiện tại
   * @returns {Promise<Object>} User profile data
   */
  async getProfile() {
    try {
      const response = await api.get(BACKEND_API.user.profile);
      return response;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      throw error;
    }
  },

  /**
   * Cập nhật thông tin profile
   * @param {Object} profileData - Dữ liệu profile cần update
   * @param {string} profileData.fullName - Họ tên
   * @param {string} profileData.email - Email
   * @param {string} profileData.phone - Số điện thoại
   * @param {string} profileData.avatar - URL avatar
   * @returns {Promise<Object>} Updated profile
   */
  async updateProfile(profileData) {
    try {
      const response = await api.put(BACKEND_API.user.updateProfile, profileData);
      return response;
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  },

  /**
   * Upload avatar
   * @param {File} file - File ảnh avatar
   * @returns {Promise<Object>} Upload result với URL mới
   */
  async uploadAvatar(file) {
    try {
      const formData = new FormData();
      formData.append('avatar', file);

      const response = await api.post(BACKEND_API.user.uploadAvatar, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response;
    } catch (error) {
      console.error('Error uploading avatar:', error);
      throw error;
    }
  },

  /**
   * Đổi mật khẩu
   * @param {Object} passwordData
   * @param {string} passwordData.currentPassword - Mật khẩu hiện tại
   * @param {string} passwordData.newPassword - Mật khẩu mới
   * @returns {Promise<Object>} Change password result
   */
  async changePassword(passwordData) {
    try {
      const response = await api.post(BACKEND_API.user.changePassword, passwordData);
      return response;
    } catch (error) {
      console.error('Error changing password:', error);
      throw error;
    }
  },

  /**
   * Xóa tài khoản
   * @param {string} password - Mật khẩu xác nhận
   * @returns {Promise<Object>} Delete account result
   */
  async deleteAccount(password) {
    try {
      const response = await api.delete(BACKEND_API.user.deleteAccount, {
        data: { password },
      });
      return response;
    } catch (error) {
      console.error('Error deleting account:', error);
      throw error;
    }
  },

  // ============================================
  // USER INFO (Từ bảng user_info)
  // ============================================

  /**
   * Lấy thông tin chi tiết của user
   * @returns {Promise<Object>} User info (address, dob, gender, etc.)
   */
  async getUserInfo() {
    try {
      const response = await api.get(BACKEND_API.user.info);
      return response;
    } catch (error) {
      console.error('Error fetching user info:', error);
      throw error;
    }
  },

  /**
   * Cập nhật thông tin chi tiết
   * @param {Object} infoData
   * @param {string} infoData.dateOfBirth - Ngày sinh (YYYY-MM-DD)
   * @param {string} infoData.gender - Giới tính (male/female/other)
   * @param {string} infoData.province - Tỉnh/Thành phố
   * @param {string} infoData.district - Quận/Huyện
   * @param {string} infoData.ward - Phường/Xã
   * @param {string} infoData.address - Địa chỉ chi tiết
   * @returns {Promise<Object>} Updated user info
   */
  async updateUserInfo(infoData) {
    try {
      const response = await api.put(BACKEND_API.user.updateInfo, infoData);
      return response;
    } catch (error) {
      console.error('Error updating user info:', error);
      throw error;
    }
  },

  // ============================================
  // USER STATISTICS
  // ============================================

  /**
   * Lấy thống kê tổng quan của user
   * @returns {Promise<Object>} User statistics
   */
  async getUserStats() {
    try {
      const response = await api.get(BACKEND_API.user.stats);
      return response;
    } catch (error) {
      console.error('Error fetching user stats:', error);
      throw error;
    }
  },

  /**
   * Lấy tiến trình cai thuốc
   * @returns {Promise<Object>} User progress data
   */
  async getUserProgress() {
    try {
      const response = await api.get(BACKEND_API.user.progress);
      return response;
    } catch (error) {
      console.error('Error fetching user progress:', error);
      throw error;
    }
  },

  // ============================================
  // PREFERENCES
  // ============================================

  /**
   * Lấy preferences của user
   * @returns {Promise<Object>} User preferences
   */
  async getPreferences() {
    try {
      const response = await api.get(BACKEND_API.user.preferences);
      return response;
    } catch (error) {
      console.error('Error fetching preferences:', error);
      throw error;
    }
  },

  /**
   * Cập nhật preferences
   * @param {Object} preferences
   * @param {boolean} preferences.emailNotifications - Nhận email thông báo
   * @param {boolean} preferences.pushNotifications - Nhận push notifications
   * @param {boolean} preferences.dailyReminders - Nhắc nhở hàng ngày
   * @param {string} preferences.language - Ngôn ngữ (vi/en)
   * @param {string} preferences.theme - Giao diện (light/dark)
   * @returns {Promise<Object>} Updated preferences
   */
  async updatePreferences(preferences) {
    try {
      const response = await api.put(BACKEND_API.user.updatePreferences, preferences);
      return response;
    } catch (error) {
      console.error('Error updating preferences:', error);
      throw error;
    }
  },
};

// Export default
export default userService;
