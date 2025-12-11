import { BACKEND_API } from '../config/api.config';
import apiClient from './api-client';
import { userService } from './user.service.js';

/**
 * Payment Service
 * Handles MoMo payment integration
 * Based on MOMO_PAYMENT_DEPLOYMENT_SUMMARY.md
 */

class PaymentService {
  /**
   * Create MoMo payment
   * Calls Lambda function: MoMoPaymentCreationFunction
   *
   * @param {object} data - Payment data
   * @param {number} data.amount - Amount in VND
   * @param {string} data.orderInfo - Order description
   * @param {string} data.subscriptionType - BASIC | PREMIUM | VIP (maps to packageType)
   * @param {string} data.programId - Program ID
   * @returns {Promise<Object>} Payment creation result with payUrl
   */
  async createMoMoPayment(data) {
    try {
      const packageType = (data.subscriptionType || '').toUpperCase();
      const response = await apiClient.post(BACKEND_API.payment.createMoMo, {
        amount: data.amount,
        orderInfo: data.orderInfo || `Nâng cấp gói ${packageType}`,
        packageType, // backend expects BASIC | PREMIUM | VIP
        subscriptionType: packageType, // keep legacy field if backend still reads it
        programId: data.programId,
        returnUrl: data.returnUrl || `${window.location.origin}/payment/callback`,
        notifyUrl: BACKEND_API.payment.momoIPN,
      });

      return response.data;
    } catch (error) {
      console.error('Error creating MoMo payment:', error);
      throw error;
    }
  }

  /**
   * Get user info (by userId) after payment callback
   * Backend does not expose check-transaction; use user-info by id instead.
   *
   * @param {string} userId - User ID
   * @returns {Promise<Object>} User info
   */
  async getUserInfoById(userId) {
    try {
      // Use /api/user-info/by-user-id (backend existing endpoint; token carries userId)
      const response = await userService.getUserInfoByUserId(userId);
      return response;
    } catch (error) {
      console.error('Error fetching user info by id:', error);
      throw error;
    }
  }

  /**
   * Get payment history
   *
   * @returns {Promise<Array>} List of user's payments
   */
  async getPaymentHistory() {
    try {
      const response = await apiClient.get(BACKEND_API.payment.history);
      return response.data;
    } catch (error) {
      console.error('Error fetching payment history:', error);

      // Fallback tạm thời: lấy thông tin thanh toán cuối cùng từ user profile
      try {
        const info = await userService.getUserInfo();
        if (info) {
          const fallback = {
            transactionId: info.lastPaymentId || 'N/A',
            amount: info.lastPaymentAmount || 0,
            method: info.paymentMethod || 'UNKNOWN',
            status: info.subscriptionStatus || 'unknown',
            date: info.lastPaymentDate || info.subscriptionExpiresAt || null,
            tier: info.subscriptionTier || 'UNKNOWN',
            note: 'FALLBACK_FROM_USER_PROFILE',
          };
          return info.lastPaymentId || info.lastPaymentAmount ? [fallback] : [];
        }
      } catch (fallbackErr) {
        console.error('Fallback via user info failed:', fallbackErr);
      }

      throw error;
    }
  }

  /**
   * Upgrade subscription (combines payment + program update)
   * This is a wrapper that:
   * 1. Creates MoMo payment
   * 2. Redirects user to MoMo payment page
   * 3. After payment callback, updates program subscription
   *
   * @param {object} data - Upgrade data
   * @param {string} data.programId - Program ID to upgrade
   * @param {string} data.targetTier - Target subscription tier (BASIC | PREMIUM)
   * @param {number} data.amount - Payment amount
   * @returns {Promise<Object>} Payment URL to redirect to
   */
  async upgradeSubscription(data) {
    try {
      // Create MoMo payment
      const paymentResult = await this.createMoMoPayment({
        amount: data.amount,
        orderInfo: `Nâng cấp lên ${data.targetTier}`,
        subscriptionType: data.targetTier, // will be uppercased & mapped to packageType inside
        programId: data.programId,
      });

      return paymentResult;
    } catch (error) {
      console.error('Error upgrading subscription:', error);
      throw error;
    }
  }
}

export default new PaymentService();
