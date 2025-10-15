/**
 * Journal Service
 * Quản lý nhật ký cá nhân và mood tracking
 */

import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Journal Management
 */
export const journalService = {
  // ============================================
  // JOURNAL CRUD
  // ============================================

  /**
   * Lấy danh sách journal entries
   * @param {Object} params
   * @param {number} params.page - Trang hiện tại
   * @param {number} params.limit - Số lượng mỗi trang
   * @param {string} params.startDate - Ngày bắt đầu
   * @param {string} params.endDate - Ngày kết thúc
   * @param {string} params.mood - Filter theo mood
   * @returns {Promise<Array>} List of journal entries
   */
  async getList(params = {}) {
    try {
      const response = await api.get(BACKEND_API.journal.list, { params });
      return response;
    } catch (error) {
      console.error('Error fetching journal list:', error);
      throw error;
    }
  },

  /**
   * Lấy chi tiết một journal entry
   * @param {string} id - ID của journal entry
   * @returns {Promise<Object>} Journal entry details
   */
  async getById(id) {
    try {
      const response = await api.get(BACKEND_API.journal.get(id));
      return response;
    } catch (error) {
      console.error('Error fetching journal entry:', error);
      throw error;
    }
  },

  /**
   * Lấy journal entry theo ngày
   * @param {string} date - Ngày cần lấy (YYYY-MM-DD)
   * @returns {Promise<Object>} Journal entry for that date
   */
  async getByDate(date) {
    try {
      const response = await api.get(BACKEND_API.journal.getByDate(date));
      return response;
    } catch (error) {
      console.error('Error fetching journal by date:', error);
      throw error;
    }
  },

  /**
   * Lấy journal entry hôm nay
   * @returns {Promise<Object>} Today's journal entry
   */
  async getToday() {
    const today = new Date().toISOString().split('T')[0];
    return this.getByDate(today);
  },

  /**
   * Tạo journal entry mới
   * @param {Object} journalData
   * @param {string} journalData.date - Ngày (YYYY-MM-DD)
   * @param {string} journalData.title - Tiêu đề
   * @param {string} journalData.content - Nội dung nhật ký
   * @param {string} journalData.mood - Tâm trạng (happy/good/neutral/sad/stressed/anxious)
   * @param {number} journalData.energyLevel - Mức năng lượng (1-10)
   * @param {number} journalData.sleepQuality - Chất lượng giấc ngủ (1-10)
   * @param {string[]} journalData.tags - Tags để phân loại
   * @param {boolean} journalData.isPrivate - Riêng tư hay public
   * @returns {Promise<Object>} Created journal entry
   */
  async create(journalData) {
    try {
      const response = await api.post(BACKEND_API.journal.create, {
        ...journalData,
        createdAt: new Date().toISOString(),
      });
      return response;
    } catch (error) {
      console.error('Error creating journal entry:', error);
      throw error;
    }
  },

  /**
   * Cập nhật journal entry
   * @param {string} id - ID của journal entry
   * @param {Object} journalData - Dữ liệu cần update
   * @returns {Promise<Object>} Updated journal entry
   */
  async update(id, journalData) {
    try {
      const response = await api.put(BACKEND_API.journal.update(id), {
        ...journalData,
        updatedAt: new Date().toISOString(),
      });
      return response;
    } catch (error) {
      console.error('Error updating journal entry:', error);
      throw error;
    }
  },

  /**
   * Xóa journal entry
   * @param {string} id - ID của journal entry
   * @returns {Promise<Object>} Delete result
   */
  async delete(id) {
    try {
      const response = await api.delete(BACKEND_API.journal.delete(id));
      return response;
    } catch (error) {
      console.error('Error deleting journal entry:', error);
      throw error;
    }
  },

  // ============================================
  // MOOD TRACKING
  // ============================================

  /**
   * Lấy lịch sử mood
   * @param {Object} params
   * @param {number} params.days - Số ngày gần đây
   * @returns {Promise<Array>} Mood history
   */
  async getMoodHistory(params = { days: 30 }) {
    try {
      const response = await api.get(BACKEND_API.journal.moodHistory, { params });
      return response;
    } catch (error) {
      console.error('Error fetching mood history:', error);
      throw error;
    }
  },

  /**
   * Lấy thống kê mood
   * @returns {Promise<Object>} Mood statistics
   */
  async getMoodStats() {
    try {
      const response = await api.get(BACKEND_API.journal.moodStats);
      return response;
    } catch (error) {
      console.error('Error fetching mood stats:', error);
      throw error;
    }
  },

  /**
   * Phân tích mood patterns
   * @param {Array} entries - Journal entries
   * @returns {Object} Mood analysis
   */
  analyzeMoodPatterns(entries) {
    if (!entries || entries.length === 0) {
      return {
        averageEnergy: 0,
        averageSleep: 0,
        moodDistribution: {},
        trends: [],
      };
    }

    // Tính average energy và sleep
    const totalEnergy = entries.reduce((sum, e) => sum + (e.energyLevel || 0), 0);
    const totalSleep = entries.reduce((sum, e) => sum + (e.sleepQuality || 0), 0);
    const avgEnergy = totalEnergy / entries.length;
    const avgSleep = totalSleep / entries.length;

    // Đếm mood distribution
    const moodCount = {};
    entries.forEach(entry => {
      if (entry.mood) {
        moodCount[entry.mood] = (moodCount[entry.mood] || 0) + 1;
      }
    });

    // Convert to percentage
    const moodDistribution = {};
    Object.keys(moodCount).forEach(mood => {
      moodDistribution[mood] = (moodCount[mood] / entries.length) * 100;
    });

    // Analyze trends (đơn giản hóa: so sánh 2 nửa dữ liệu)
    const midPoint = Math.floor(entries.length / 2);
    const firstHalf = entries.slice(0, midPoint);
    const secondHalf = entries.slice(midPoint);

    const firstHalfEnergy = firstHalf.reduce((sum, e) => sum + (e.energyLevel || 0), 0) / firstHalf.length;
    const secondHalfEnergy = secondHalf.reduce((sum, e) => sum + (e.energyLevel || 0), 0) / secondHalf.length;

    const trends = [];
    if (secondHalfEnergy > firstHalfEnergy + 1) {
      trends.push('Năng lượng đang tăng lên 📈');
    } else if (secondHalfEnergy < firstHalfEnergy - 1) {
      trends.push('Năng lượng đang giảm xuống 📉');
    }

    return {
      averageEnergy: Math.round(avgEnergy * 10) / 10,
      averageSleep: Math.round(avgSleep * 10) / 10,
      moodDistribution,
      trends,
      totalEntries: entries.length,
    };
  },

  // ============================================
  // MOOD OPTIONS
  // ============================================

  /**
   * Lấy danh sách mood options
   * @returns {Array} Mood options
   */
  getMoodOptions() {
    return [
      { value: 'happy', label: 'Vui vẻ', emoji: '😄', color: '#4CAF50' },
      { value: 'good', label: 'Tốt', emoji: '🙂', color: '#8BC34A' },
      { value: 'neutral', label: 'Bình thường', emoji: '😐', color: '#FFC107' },
      { value: 'sad', label: 'Buồn', emoji: '😢', color: '#FF9800' },
      { value: 'stressed', label: 'Căng thẳng', emoji: '😫', color: '#FF5722' },
      { value: 'anxious', label: 'Lo lắng', emoji: '😰', color: '#F44336' },
      { value: 'angry', label: 'Tức giận', emoji: '😠', color: '#D32F2F' },
      { value: 'tired', label: 'Mệt mỏi', emoji: '😴', color: '#9E9E9E' },
    ];
  },

  /**
   * Get mood color
   * @param {string} mood - Mood value
   * @returns {string} Color hex
   */
  getMoodColor(mood) {
    const moodOptions = this.getMoodOptions();
    const moodOption = moodOptions.find(m => m.value === mood);
    return moodOption?.color || '#9E9E9E';
  },

  /**
   * Get mood emoji
   * @param {string} mood - Mood value
   * @returns {string} Emoji
   */
  getMoodEmoji(mood) {
    const moodOptions = this.getMoodOptions();
    const moodOption = moodOptions.find(m => m.value === mood);
    return moodOption?.emoji || '😐';
  },

  // ============================================
  // JOURNAL PROMPTS
  // ============================================

  /**
   * Lấy journal prompts (gợi ý viết nhật ký)
   * @returns {Array} Journal prompts
   */
  getJournalPrompts() {
    return [
      'Hôm nay tôi cảm thấy biết ơn về...',
      'Một thử thách tôi đã vượt qua hôm nay là...',
      'Điều khiến tôi muốn hút thuốc nhiều nhất hôm nay là...',
      'Tôi đã đối phó với cơn thèm thuốc bằng cách...',
      'Sức khỏe của tôi đã cải thiện như thế nào...',
      'Người ủng hộ tôi nhiều nhất trong hành trình này là...',
      'Mục tiêu của tôi cho tuần tới là...',
      'Tôi tự hào về bản thân vì...',
      'Một bài học tôi học được hôm nay là...',
      'Kế hoạch của tôi để duy trì động lực là...',
    ];
  },

  /**
   * Lấy random prompt
   * @returns {string} Random journal prompt
   */
  getRandomPrompt() {
    const prompts = this.getJournalPrompts();
    return prompts[Math.floor(Math.random() * prompts.length)];
  },

  // ============================================
  // STATISTICS
  // ============================================

  /**
   * Tính streak viết nhật ký
   * @param {Array} entries - Journal entries (sorted by date desc)
   * @returns {Object} Streak info
   */
  calculateJournalStreak(entries) {
    if (!entries || entries.length === 0) {
      return { currentStreak: 0, longestStreak: 0 };
    }

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Sort by date descending
    const sortedEntries = [...entries].sort((a, b) => 
      new Date(b.date) - new Date(a.date)
    );

    // Check current streak
    let checkDate = new Date(today);
    for (let i = 0; i < sortedEntries.length; i++) {
      const entryDate = new Date(sortedEntries[i].date);
      entryDate.setHours(0, 0, 0, 0);

      if (entryDate.getTime() === checkDate.getTime()) {
        tempStreak++;
        currentStreak = tempStreak;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    // Calculate longest streak
    tempStreak = 1;
    for (let i = 1; i < sortedEntries.length; i++) {
      const prevDate = new Date(sortedEntries[i - 1].date);
      const currDate = new Date(sortedEntries[i].date);
      const diffDays = Math.floor((prevDate - currDate) / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        tempStreak++;
        longestStreak = Math.max(longestStreak, tempStreak);
      } else {
        tempStreak = 1;
      }
    }

    longestStreak = Math.max(longestStreak, currentStreak);

    return {
      currentStreak,
      longestStreak,
      totalEntries: entries.length,
    };
  },
};

// Export default
export default journalService;
