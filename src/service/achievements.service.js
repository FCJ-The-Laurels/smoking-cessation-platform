/**
 * Achievements Service
 * Quản lý thành tựu, huy hiệu và cấp độ
 */

import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Achievements Management
 */
export const achievementsService = {
  // ============================================
  // ACHIEVEMENTS
  // ============================================

  /**
   * Lấy danh sách tất cả achievements có sẵn
   * @returns {Promise<Array>} All available achievements
   */
  async getAllAchievements() {
    try {
      const response = await api.get(BACKEND_API.achievements.all);
      return response;
    } catch (error) {
      console.error('Error fetching all achievements:', error);
      throw error;
    }
  },

  /**
   * Lấy achievements của user
   * @returns {Promise<Array>} User's achievements
   */
  async getUserAchievements() {
    try {
      const response = await api.get(BACKEND_API.achievements.userAchievements);
      return response;
    } catch (error) {
      console.error('Error fetching user achievements:', error);
      throw error;
    }
  },

  /**
   * Unlock achievement
   * @param {string} achievementId - ID của achievement
   * @returns {Promise<Object>} Unlocked achievement
   */
  async unlockAchievement(achievementId) {
    try {
      const response = await api.post(
        BACKEND_API.achievements.unlock(achievementId),
        {
          unlockedAt: new Date().toISOString(),
        }
      );
      return response;
    } catch (error) {
      console.error('Error unlocking achievement:', error);
      throw error;
    }
  },

  // ============================================
  // BADGES
  // ============================================

  /**
   * Lấy danh sách badges
   * @returns {Promise<Array>} User's badges
   */
  async getBadges() {
    try {
      const response = await api.get(BACKEND_API.achievements.badges);
      return response;
    } catch (error) {
      console.error('Error fetching badges:', error);
      throw error;
    }
  },

  // ============================================
  // LEVELS & PROGRESS
  // ============================================

  /**
   * Lấy thông tin về levels
   * @returns {Promise<Object>} Levels info
   */
  async getLevels() {
    try {
      const response = await api.get(BACKEND_API.achievements.levels);
      return response;
    } catch (error) {
      console.error('Error fetching levels:', error);
      throw error;
    }
  },

  /**
   * Lấy tiến độ achievements
   * @returns {Promise<Object>} Achievements progress
   */
  async getProgress() {
    try {
      const response = await api.get(BACKEND_API.achievements.progress);
      return response;
    } catch (error) {
      console.error('Error fetching achievements progress:', error);
      throw error;
    }
  },

  // ============================================
  // PREDEFINED ACHIEVEMENTS
  // ============================================

  /**
   * Danh sách achievements templates
   * @returns {Array} Achievement templates
   */
  getAchievementTemplates() {
    return [
      // TIME-BASED ACHIEVEMENTS
      {
        id: 'smoke_free_24h',
        title: 'Ngày đầu tiên',
        description: 'Hoàn thành 24 giờ không hút thuốc',
        category: 'time',
        icon: '🌅',
        points: 10,
        requirements: { daysQuit: 1 },
      },
      {
        id: 'smoke_free_3days',
        title: 'Ba ngày kiên định',
        description: '3 ngày không hút thuốc - cột mốc quan trọng đầu tiên',
        category: 'time',
        icon: '🌟',
        points: 25,
        requirements: { daysQuit: 3 },
      },
      {
        id: 'smoke_free_week',
        title: 'Tuần lễ thành công',
        description: 'Hoàn thành 1 tuần không hút thuốc',
        category: 'time',
        icon: '📅',
        points: 50,
        requirements: { daysQuit: 7 },
      },
      {
        id: 'smoke_free_month',
        title: 'Tháng đầu tiên',
        description: '30 ngày không hút thuốc - một thành tựu lớn!',
        category: 'time',
        icon: '🏆',
        points: 100,
        requirements: { daysQuit: 30 },
      },
      {
        id: 'smoke_free_100days',
        title: 'Century Milestone',
        description: '100 ngày không hút thuốc',
        category: 'time',
        icon: '💯',
        points: 200,
        requirements: { daysQuit: 100 },
      },
      {
        id: 'smoke_free_year',
        title: 'Một năm tự do',
        description: 'Kỷ niệm 1 năm không hút thuốc!',
        category: 'time',
        icon: '🎉',
        points: 500,
        requirements: { daysQuit: 365 },
      },

      // HEALTH-BASED ACHIEVEMENTS
      {
        id: 'heart_normal',
        title: 'Tim khỏe mạnh',
        description: 'Nhịp tim đã trở về bình thường',
        category: 'health',
        icon: '❤️',
        points: 30,
        requirements: { hoursQuit: 12 },
      },
      {
        id: 'lungs_improved',
        title: 'Phổi cải thiện',
        description: 'Chức năng phổi được cải thiện đáng kể',
        category: 'health',
        icon: '🫁',
        points: 75,
        requirements: { daysQuit: 14 },
      },
      {
        id: 'exercise_5k',
        title: 'Runner',
        description: 'Chạy bộ được 5km liên tục',
        category: 'health',
        icon: '🏃',
        points: 100,
        requirements: { exerciseDistance: 5 },
      },

      // FINANCIAL ACHIEVEMENTS
      {
        id: 'save_100k',
        title: 'Tiết kiệm đầu tiên',
        description: 'Tiết kiệm được 100,000 VNĐ',
        category: 'financial',
        icon: '💰',
        points: 20,
        requirements: { moneySaved: 100000 },
      },
      {
        id: 'save_1m',
        title: 'Triệu phú nhỏ',
        description: 'Tiết kiệm được 1,000,000 VNĐ',
        category: 'financial',
        icon: '💎',
        points: 100,
        requirements: { moneySaved: 1000000 },
      },
      {
        id: 'save_10m',
        title: 'Kho báu',
        description: 'Tiết kiệm được 10,000,000 VNĐ',
        category: 'financial',
        icon: '💸',
        points: 500,
        requirements: { moneySaved: 10000000 },
      },

      // SOCIAL ACHIEVEMENTS
      {
        id: 'first_post',
        title: 'Chia sẻ đầu tiên',
        description: 'Đăng bài viết đầu tiên trong cộng đồng',
        category: 'social',
        icon: '✍️',
        points: 15,
        requirements: { postsCreated: 1 },
      },
      {
        id: 'active_member',
        title: 'Thành viên tích cực',
        description: 'Đăng 10 bài viết trong cộng đồng',
        category: 'social',
        icon: '👥',
        points: 50,
        requirements: { postsCreated: 10 },
      },
      {
        id: 'helpful_member',
        title: 'Người giúp đỡ',
        description: 'Nhận được 50 likes từ cộng đồng',
        category: 'social',
        icon: '🤝',
        points: 75,
        requirements: { likesReceived: 50 },
      },

      // PROGRESS ACHIEVEMENTS
      {
        id: 'craving_resist_10',
        title: 'Ý chí mạnh mẽ',
        description: 'Chống lại được 10 cơn thèm thuốc',
        category: 'progress',
        icon: '💪',
        points: 40,
        requirements: { cravingsResisted: 10 },
      },
      {
        id: 'journal_streak_7',
        title: 'Nhà văn chuyên nghiệp',
        description: 'Viết nhật ký 7 ngày liên tiếp',
        category: 'progress',
        icon: '📝',
        points: 35,
        requirements: { journalStreak: 7 },
      },
      {
        id: 'goal_complete_5',
        title: 'Chinh phục mục tiêu',
        description: 'Hoàn thành 5 mục tiêu',
        category: 'progress',
        icon: '🎯',
        points: 60,
        requirements: { goalsCompleted: 5 },
      },

      // SPECIAL ACHIEVEMENTS
      {
        id: 'new_year_quit',
        title: 'Quyết tâm năm mới',
        description: 'Bắt đầu cai thuốc vào ngày đầu năm',
        category: 'special',
        icon: '🎊',
        points: 50,
        requirements: { quitDateIsNewYear: true },
      },
      {
        id: 'world_no_tobacco_day',
        title: 'Ngày Thế giới không thuốc lá',
        description: 'Cai thuốc vào 31/5',
        category: 'special',
        icon: '🌍',
        points: 50,
        requirements: { quitDateIs0531: true },
      },
    ];
  },

  /**
   * Check achievements tự động
   * @param {Object} userStats - User statistics
   * @returns {Array} Newly unlocked achievements
   */
  checkAchievements(userStats) {
    const templates = this.getAchievementTemplates();
    const unlockedAchievements = [];

    templates.forEach(achievement => {
      if (this.meetsRequirements(achievement.requirements, userStats)) {
        unlockedAchievements.push(achievement);
      }
    });

    return unlockedAchievements;
  },

  /**
   * Kiểm tra requirements
   * @param {Object} requirements - Achievement requirements
   * @param {Object} userStats - User statistics
   * @returns {boolean} True if meets requirements
   */
  meetsRequirements(requirements, userStats) {
    for (const [key, value] of Object.entries(requirements)) {
      if (userStats[key] === undefined || userStats[key] < value) {
        return false;
      }
    }
    return true;
  },

  // ============================================
  // LEVELS CALCULATION
  // ============================================

  /**
   * Tính level dựa trên points
   * @param {number} points - Total points
   * @returns {Object} Level info
   */
  calculateLevel(points) {
    const levels = [
      { level: 1, minPoints: 0, maxPoints: 99, title: 'Người mới bắt đầu', icon: '🌱' },
      { level: 2, minPoints: 100, maxPoints: 249, title: 'Học viên', icon: '📚' },
      { level: 3, minPoints: 250, maxPoints: 499, title: 'Chiến binh', icon: '⚔️' },
      { level: 4, minPoints: 500, maxPoints: 999, title: 'Chuyên gia', icon: '🎖️' },
      { level: 5, minPoints: 1000, maxPoints: 1999, title: 'Bậc thầy', icon: '🏅' },
      { level: 6, minPoints: 2000, maxPoints: 4999, title: 'Huyền thoại', icon: '⭐' },
      { level: 7, minPoints: 5000, maxPoints: Infinity, title: 'Vĩ đại', icon: '👑' },
    ];

    const currentLevel = levels.find(l => points >= l.minPoints && points <= l.maxPoints) || levels[0];
    const nextLevel = levels.find(l => l.level === currentLevel.level + 1);

    let progressToNextLevel = 0;
    if (nextLevel) {
      const pointsInCurrentLevel = points - currentLevel.minPoints;
      const pointsNeededForNextLevel = nextLevel.minPoints - currentLevel.minPoints;
      progressToNextLevel = (pointsInCurrentLevel / pointsNeededForNextLevel) * 100;
    } else {
      progressToNextLevel = 100; // Max level
    }

    return {
      currentLevel: currentLevel.level,
      currentLevelTitle: currentLevel.title,
      currentLevelIcon: currentLevel.icon,
      totalPoints: points,
      nextLevel: nextLevel?.level || null,
      nextLevelTitle: nextLevel?.title || 'Max Level',
      pointsToNextLevel: nextLevel ? nextLevel.minPoints - points : 0,
      progressToNextLevel: Math.round(progressToNextLevel),
    };
  },

  // ============================================
  // BADGES
  // ============================================

  /**
   * Danh sách badge categories
   * @returns {Array} Badge categories
   */
  getBadgeCategories() {
    return [
      {
        category: 'time',
        name: 'Thời gian',
        description: 'Hoàn thành các mốc thời gian',
        icon: '⏰',
      },
      {
        category: 'health',
        name: 'Sức khỏe',
        description: 'Cải thiện sức khỏe',
        icon: '❤️',
      },
      {
        category: 'financial',
        name: 'Tài chính',
        description: 'Tiết kiệm tiền bạc',
        icon: '💰',
      },
      {
        category: 'social',
        name: 'Cộng đồng',
        description: 'Tham gia cộng đồng',
        icon: '👥',
      },
      {
        category: 'progress',
        name: 'Tiến độ',
        description: 'Hoàn thành các mục tiêu',
        icon: '📈',
      },
      {
        category: 'special',
        name: 'Đặc biệt',
        description: 'Thành tựu hiếm',
        icon: '✨',
      },
    ];
  },
};

// Export default
export default achievementsService;
