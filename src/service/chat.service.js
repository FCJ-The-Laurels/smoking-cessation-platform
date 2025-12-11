import { BACKEND_API } from '../config/api.config';
import apiClient from './api-client';

/**
 * Chat Service
 * Handles chat room and messaging API calls
 * Based on BUSINESS_RULES.md BR-022 to BR-028
 */

class ChatService {
  /**
   * Create a chat room between user (VIP) and coach
   * BR-022: Chat room has 2 participants (VIP + Coach)
   * BR-023: Auto-created when user selects coach
   *
   * @param {object} data - { vipId, coachId } (vipId from JWT token)
   * @returns {Promise<Object>} Created chat room
   */
  async createChatRoom(data) {
    try {
      const response = await apiClient.post(BACKEND_API.chat.createRoom, data);
      return response.data;
    } catch (error) {
      console.error('Error creating chat room:', error);
      throw error;
    }
  }

  /**
   * Get user's chat rooms
   * BR-029: User can only see chat rooms they're in
   *
   * @returns {Promise<Array>} List of user's chat rooms
   */
  async getMyChatRooms() {
    try {
      const response = await apiClient.get(BACKEND_API.chat.myRooms);
      return response.data;
    } catch (error) {
      console.error('Error fetching chat rooms:', error);
      throw error;
    }
  }

  /**
   * Get specific chat room details
   *
   * @param {string} roomId - Chat room ID
   * @returns {Promise<Object>} Chat room details
   */
  async getChatRoom(roomId) {
    try {
      const response = await apiClient.get(BACKEND_API.chat.getRoom(roomId));
      return response.data;
    } catch (error) {
      console.error(`Error fetching chat room ${roomId}:`, error);
      throw error;
    }
  }

  /**
   * Get messages in a chat room
   * BR-018: Paginated message history (default 50 messages)
   *
   * @param {string} roomId - Chat room ID
   * @param {number} page - Page number (default 0)
   * @param {number} size - Page size (default 50)
   * @returns {Promise<Object>} Message list with pagination
   */
  async getMessages(roomId, page = 0, size = 50) {
    try {
      const response = await apiClient.get(
        `${BACKEND_API.chat.getMessages(roomId)}?page=${page}&size=${size}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error fetching messages for room ${roomId}:`, error);
      throw error;
    }
  }

  /**
   * Upload file for chat
   * BR-029: Max file size 25MB
   * BR-028: Support IMAGE, VOICE, FILE types
   *
   * @param {File} file - File to upload
   * @param {string} type - File type (IMAGE, VOICE, FILE)
   * @returns {Promise<Object>} Upload result with fileUrl and metadata
   */
  async uploadFile(file, type = 'FILE') {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);

      const response = await apiClient.post(BACKEND_API.chat.uploadFile, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  }

  /**
   * Send message via REST API (fallback if WebSocket not available)
   * Note: Real-time messaging should use WebSocket
   *
   * @param {string} roomId - Chat room ID
   * @param {object} message - Message data
   * @returns {Promise<Object>} Sent message
   */
  async sendMessage(roomId, message) {
    try {
      // This is a fallback REST endpoint
      // Real implementation should use WebSocket
      const response = await apiClient.post(
        `${BACKEND_API.chat.getRoom(roomId)}/messages`,
        message
      );
      return response.data;
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  }
}

export default new ChatService();
