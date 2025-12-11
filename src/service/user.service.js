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
   * Alias cho getUserInfo() để backward compatibility
   * @returns {Promise<Object>} User profile data
   */
  async getProfile() {
    try {
      const response = await this.getUserInfo();
      return response;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      throw error;
    }
  },

  /**
   * Cập nhật thông tin profile
   * Sử dụng userId từ token (X-User-Id header) để update trực tiếp
   * Auto-create user nếu chưa tồn tại
   * @param {Object} profileData - Dữ liệu profile cần update
   * @param {string} [profileData.fullName] - Họ tên
   * @param {string} [profileData.avatarUrl] - URL avatar
   * @param {string} [profileData.phoneNumber] - Số điện thoại
   * @param {string} [profileData.address] - Địa chỉ
   * @returns {Promise<Object>} Updated profile
   */
  async updateProfile(profileData) {
    try {
      // Ensure user exists in database (auto-create if not)
      await this.ensureUserExists();

      // Update directly using userId from token (no need to get record ID first)
      const response = await this.updateUserInfoByUserId(profileData);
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
  // USER INFO (API Gateway endpoints - UPDATED for backend API)
  // ============================================

  /**
   * Lấy thông tin chi tiết của user (by user ID from token)
   * API Gateway auto-inject X-User-Id header từ Cognito token
   * @returns {Promise<Object>} User info { id, userId, fullName, avatarUrl, phoneNumber, address }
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
   * Lấy user info theo record ID
   * @param {string} id - Record ID (UUID)
   * @returns {Promise<Object>} User info
   */
  async getUserInfoById(id) {
    try {
      const response = await api.get(BACKEND_API.user.getInfoById(id));
      return response;
    } catch (error) {
      console.error('Error fetching user info by ID:', error);
      throw error;
    }
  },

  /**
   * Lấy user info theo Cognito userId (public endpoint)
   * @param {string} userId - Cognito User ID (UUID)
   * @returns {Promise<Object>} User info { fullName, avatarUrl, ... }
   */
  async getUserInfoByUserId(userId) {
    try {
      const response = await api.get(BACKEND_API.user.getInfoByUserId(userId));
      return response;
    } catch (error) {
      console.error('Error fetching user info by userId:', error);
      throw error;
    }
  },

  /**
   * Tạo user info record mới với đầy đủ thông tin
   * @param {Object} infoData
   * @param {string} infoData.fullName - Họ tên
   * @param {string} infoData.avatarUrl - URL avatar
   * @param {string} infoData.phoneNumber - Số điện thoại
   * @param {string} infoData.address - Địa chỉ
   * @returns {Promise<Object>} Created user info
   */
  async createUserInfo(infoData) {
    try {
      const response = await api.post(BACKEND_API.user.createInfo, infoData);
      return response;
    } catch (error) {
      console.error('Error creating user info:', error);
      throw error;
    }
  },

  /**
   * Tạo user info record trống (chỉ có userId)
   * @returns {Promise<Object>} Empty user info record
   */
  async createEmptyUserInfo() {
    try {
      const response = await api.post(BACKEND_API.user.createEmptyInfo);
      return response;
    } catch (error) {
      console.error('Error creating empty user info:', error);
      throw error;
    }
  },

  /**
   * Cập nhật toàn bộ thông tin user (PUT - full update)
   * @param {string} id - Record ID (UUID)
   * @param {Object} infoData - Full data cần update
   * @returns {Promise<Object>} Updated user info
   */
  async updateUserInfoFull(id, infoData) {
    try {
      const response = await api.put(BACKEND_API.user.updateInfo(id), infoData);
      return response;
    } catch (error) {
      console.error('Error updating user info (full):', error);
      throw error;
    }
  },

  /**
   * Cập nhật một phần thông tin user (PATCH - partial update) by user ID
   * Sử dụng userId từ token (X-User-Id header) - RECOMMENDED
   * @param {Object} infoData - Partial data (chỉ field cần update)
   * @param {string} [infoData.fullName] - Họ tên
   * @param {string} [infoData.avatarUrl] - URL avatar
   * @param {string} [infoData.phoneNumber] - Số điện thoại
   * @param {string} [infoData.address] - Địa chỉ
   * @returns {Promise<Object>} Updated user info
   */
  async updateUserInfoByUserId(infoData) {
    try {
      const response = await api.patch(BACKEND_API.user.patchInfoByUserId, infoData);
      return response;
    } catch (error) {
      console.error('Error updating user info by userId:', error);
      throw error;
    }
  },

  /**
   * Cập nhật thông tin thanh toán/thuê bao sau khi thanh toán (PATCH by userId)
   * Các field hỗ trợ: subscriptionTier, subscriptionStatus, subscriptionExpiresAt,
   * paymentMethod, lastPaymentId, lastPaymentDate, lastPaymentAmount,
   * nextBillingDate, autoRenewal
   * @param {Object} paymentInfo
   */
  async updatePaymentInfo(paymentInfo) {
    return this.updateUserInfoByUserId(paymentInfo);
  },

  /**
   * Xóa user info record
   * @param {string} id - Record ID (UUID)
   * @returns {Promise<void>} No content (204)
   */
  async deleteUserInfo(id) {
    try {
      const response = await api.delete(BACKEND_API.user.deleteInfo(id));
      return response;
    } catch (error) {
      console.error('Error deleting user info:', error);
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

  // ============================================
  // SUBSCRIPTION MANAGEMENT
  // ============================================

  /**
   * Update user subscription/membership information
   * Called after successful payment or subscription change
   *
   * NOTE: Trial-related fields are managed by Program Service, NOT User Service
   *
   * @param {object} subscriptionData - Subscription update data
   * @param {string} subscriptionData.tier - Subscription tier (BASIC|PREMIUM|VIP)
   * @param {string} subscriptionData.status - Subscription status (ACTIVE|GRACE|EXPIRED|CANCELLED)
   * @param {string} [subscriptionData.expiresAt] - Subscription expiration date (ISO8601)
   * @param {string} [subscriptionData.paymentMethod] - Payment method (MOMO|CREDIT_CARD|BANK_TRANSFER)
   * @param {string} [subscriptionData.paymentId] - Last payment transaction ID
   * @param {string} [subscriptionData.paymentDate] - Last payment date (ISO8601)
   * @param {number} [subscriptionData.paymentAmount] - Last payment amount in VND
   * @param {string} [subscriptionData.nextBillingDate] - Next billing date (ISO8601)
   * @param {boolean} [subscriptionData.autoRenewal] - Auto-renewal enabled
   * @returns {Promise<object>} Updated user info
   */
  async updateSubscription(subscriptionData) {
    try {
      const response = await api.patch(BACKEND_API.user.patchInfoByUserId, {
        subscriptionTier: subscriptionData.tier,
        subscriptionStatus: subscriptionData.status,
        subscriptionExpiresAt: subscriptionData.expiresAt,

        paymentMethod: subscriptionData.paymentMethod || null,
        lastPaymentId: subscriptionData.paymentId || null,
        lastPaymentDate: subscriptionData.paymentDate || null,
        lastPaymentAmount: subscriptionData.paymentAmount || null,

        nextBillingDate: subscriptionData.nextBillingDate || null,
        autoRenewal: subscriptionData.autoRenewal || false,
      });

      return response;
    } catch (error) {
      console.error('Failed to update subscription:', error);
      throw error;
    }
  },

  /**
   * Get user subscription status
   * Returns subscription information from User Service
   *
   * NOTE: Trial info (isTrial, trialRemainingDays, etc.) is managed by Program Service
   * Use useDashboardData() or programService to get trial information
   *
   * @returns {Promise<object>} User subscription data
   */
  async getSubscriptionStatus() {
    try {
      const response = await api.get(BACKEND_API.user.info);
      return {
        tier: response.subscriptionTier,
        status: response.subscriptionStatus,
        expiresAt: response.subscriptionExpiresAt,
        paymentMethod: response.paymentMethod,
        lastPaymentDate: response.lastPaymentDate,
        nextBillingDate: response.nextBillingDate,
        autoRenewal: response.autoRenewal,
      };
    } catch (error) {
      console.error('Failed to get subscription status:', error);
      throw error;
    }
  },

  // ============================================
  // HELPER METHODS
  // ============================================

  /**
   * Đảm bảo user đã tồn tại trong database
   * Tự động tạo empty record nếu chưa có (404)
   * @returns {Promise<void>}
   */
  async ensureUserExists() {
    try {
      // Try to get user info
      await this.getUserInfo();
    } catch (error) {
      // If user not found (404), create empty record
      if (error.status === 404) {
        console.log('📝 User not found, creating empty user info record...');
        await this.createEmptyUserInfo();
        console.log('✅ Empty user info record created successfully');
      } else {
        // Other errors, re-throw
        throw error;
      }
    }
  },
};

// Export default
export default userService;
