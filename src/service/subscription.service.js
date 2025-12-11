import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';
import userService from './user.service';
import programService from './program.service';
import paymentService from './payment.service';
import { SUBSCRIPTION_PRICING } from '../constants/subscriptionTiers';

/**
 * Subscription Service
 *
 * Handles subscription and payment operations:
 * - Check trial status
 * - Upgrade subscription (mock payment)
 * - Upgrade from trial with MoMo payment
 * - Handle payment success callback
 *
 * API Documentation: API_PROCESS_DOCUMENTATION.md - Flow 7
 */

const subscriptionService = {
  /**
   * Get subscription status for current user
   *
   * GET /api/subscriptions/me
   *
   * @returns {Promise<Object>} Subscription status
   *
   * Response format:
   * {
   *   tier: "BASIC" | "PREMIUM" | "VIP",
   *   status: "ACTIVE" | "EXPIRED" | "CANCELLED",
   *   expiresAt: "2026-12-01T00:00:00Z",
   *   paymentMethod: "MOMO" | "CREDIT_CARD",
   *   lastPaymentId: "transaction-id",
   *   lastPaymentDate: "2025-12-01T00:00:00Z",
   *   lastPaymentAmount: 99000,
   *   nextBillingDate: "2026-01-01T00:00:00Z",
   *   autoRenewal: false
   * }
   *
   * @example
   * const status = await subscriptionService.getStatus();
   * if (status.status === 'EXPIRED') {
   *   // Show renewal prompt
   * }
   */
  async getStatus() {
    try {
      const response = await api.get(BACKEND_API.program.subscription.getStatus);
      return response;
    } catch (error) {
      console.error('Error fetching subscription status:', error);
      throw error;
    }
  },

  /**
   * Get trial status for a program
   *
   * GET /api/programs/{id}/trial-status
   *
   * @param {string} programId - Program ID
   * @returns {Promise<Object>} Trial status
   *
   * Response format:
   * {
   *   isTrial: true,
   *   trialStartDate: "2025-12-01T00:00:00Z",
   *   trialEndDate: "2025-12-08T00:00:00Z",
   *   trialRemainingDays: 2,
   *   isExpired: false
   * }
   */
  async getTrialStatus(programId) {
    try {
      const response = await api.get(
        BACKEND_API.program.management.trialStatus(programId)
      );
      return response;
    } catch (error) {
      console.error('Error fetching trial status:', error);
      throw error;
    }
  },

  /**
   * Upgrade subscription (mock payment)
   *
   * POST /api/subscriptions/upgrade
   * Body: { targetTier, paymentProvider, transactionId }
   *
   * @param {Object} upgradeData - Upgrade data
   * @param {string} upgradeData.targetTier - Target tier (BASIC, PREMIUM, VIP)
   * @param {string} [upgradeData.paymentProvider] - Payment provider (MOCK, MOMO). Default: from cookie or "MOCK"
   * @param {string} [upgradeData.transactionId] - Transaction ID. Default: from cookie or generate mock
   * @returns {Promise<Object>} Upgrade result
   *
   * Response format:
   * {
   *   success: true,
   *   subscriptionId: "uuid",
   *   programId: "uuid",
   *   status: "ACTIVE",
   *   expiresAt: "2026-12-01T00:00:00Z"
   * }
   *
   * NOTE: paymentProvider and transactionId are retrieved from:
   * 1. upgradeData parameter (if provided)
   * 2. user_info cookie (paymentMethod -> paymentProvider, lastPaymentId -> transactionId)
   * 3. userService.getUserInfo() (if cookie not available)
   * 4. Default values (MOCK, mock-tx-{timestamp})
   */
  async upgradeSubscription(upgradeData) {
    // Enforce real payment (no mock fallback)
    const { targetTier, paymentProvider, transactionId } = upgradeData;

    if (!targetTier) {
      throw new Error('targetTier is required');
    }
    if (!paymentProvider) {
      throw new Error('paymentProvider is required (e.g., MOMO)');
    }
    if (!transactionId) {
      throw new Error('transactionId is required');
    }

    const requestBody = {
      targetTier,
      paymentProvider,
      transactionId,
    };

    try {
      const response = await api.post(
        BACKEND_API.program.subscription.upgrade,
        requestBody
      );
      return response;
    } catch (error) {
      console.error('Error upgrading subscription:', error);
      throw error;
    }
  },

  /**
   * Upgrade from trial to paid subscription
   * Orchestrates Program Service, Payment Service, and User Service
   *
   * Flow:
   * 1. Get trial status from Program Service
   * 2. Create MoMo payment
   * 3. Redirect to MoMo (payment happens externally)
   * 4. After payment success, IPN callback will trigger:
   *    → Program Service: upgrade-from-trial
   *    → User Service: update subscription
   *
   * @param {string} programId - Program ID to upgrade
   * @param {string} tier - Target subscription tier (BASIC|PREMIUM|VIP)
   * @returns {Promise<Object>} Payment result with payUrl for redirect
   */
  async upgradeFromTrial(programId, tier) {
    try {
      // 1. Get trial status from Program Service
      const trialStatus = await programService.getTrialStatus(programId);

      if (!trialStatus.isTrial) {
        throw new Error('Program is not in trial mode');
      }

      if (trialStatus.isExpired) {
        throw new Error('Trial has expired');
      }

      // 2. Create MoMo payment
      const pricing = SUBSCRIPTION_PRICING[tier];
      if (!pricing) {
        throw new Error(`Invalid subscription tier: ${tier}`);
      }

      const paymentResult = await paymentService.createMoMoPayment({
        amount: pricing.price,
        orderInfo: `Nâng cấp lên ${tier}`,
        subscriptionType: tier,
        programId: programId,
      });

      // 3. Return payment result (frontend will redirect to payUrl)
      // After payment success, IPN callback will handle the rest
      return paymentResult;
    } catch (error) {
      console.error('Failed to upgrade from trial:', error);
      throw error;
    }
  },

  /**
   * Handle payment callback (called after MoMo IPN)
   * Updates user subscription status in User Service
   *
   * NOTE: Trial fields are managed by Program Service
   * This method only updates subscription tier, status, and payment info in User Service
   *
   * This method is called from the payment confirmation page
   * after MoMo redirects back to the app
   *
   * @param {Object} paymentData - Payment callback data
   * @param {string} paymentData.subscriptionType - Target tier (BASIC|PREMIUM|VIP)
   * @param {string} paymentData.transactionId - MoMo transaction ID
   * @param {number} paymentData.amount - Payment amount in VND
   * @param {string} paymentData.programId - Program ID (optional)
   * @returns {Promise<Object>} Success result
   */
  async handlePaymentSuccess(paymentData) {
    try {
      // Calculate subscription dates
      const now = new Date();
      const expiresAt = new Date(now);
      expiresAt.setDate(expiresAt.getDate() + 30); // 30-day subscription

      const nextBillingDate = new Date(expiresAt);

      // Update user subscription in User Service (no trial fields)
      await userService.updateSubscription({
        tier: paymentData.subscriptionType,
        status: 'ACTIVE',
        expiresAt: expiresAt.toISOString(),

        paymentMethod: 'MOMO',
        paymentId: paymentData.transactionId,
        paymentDate: new Date().toISOString(),
        paymentAmount: paymentData.amount,

        nextBillingDate: nextBillingDate.toISOString(),
        autoRenewal: false,
      });

      return { success: true };
    } catch (error) {
      console.error('Failed to handle payment success:', error);
      throw error;
    }
  },
};

export default subscriptionService;
