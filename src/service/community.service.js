/**
 * Community Service
 * Quản lý posts, comments, reactions trong cộng đồng
 */

import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Community Management
 */
export const communityService = {
  // ============================================
  // POSTS
  // ============================================

  /**
   * Lấy danh sách posts
   * @param {Object} params
   * @param {number} params.page - Trang hiện tại
   * @param {number} params.limit - Số lượng mỗi trang
   * @param {string} params.sort - Sắp xếp (recent/popular/trending)
   * @param {string} params.category - Filter theo category
   * @returns {Promise<Array>} List of posts
   */
  async getPosts(params = {}) {
    try {
      const response = await api.get(BACKEND_API.community.posts, { params });
      return response;
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw error;
    }
  },

  /**
   * Lấy chi tiết một post
   * @param {string} postId - ID của post
   * @returns {Promise<Object>} Post details
   */
  async getPost(postId) {
    try {
      const response = await api.get(BACKEND_API.community.getPost(postId));
      return response;
    } catch (error) {
      console.error('Error fetching post:', error);
      throw error;
    }
  },

  /**
   * Tạo post mới
   * @param {Object} postData
   * @param {string} postData.title - Tiêu đề
   * @param {string} postData.content - Nội dung
   * @param {string} postData.category - Danh mục (story/question/tip/support)
   * @param {string[]} postData.tags - Tags
   * @param {string[]} postData.images - URLs của ảnh (optional)
   * @returns {Promise<Object>} Created post
   */
  async createPost(postData) {
    try {
      const response = await api.post(BACKEND_API.community.createPost, {
        ...postData,
        createdAt: new Date().toISOString(),
        likesCount: 0,
        commentsCount: 0,
      });
      return response;
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  },

  /**
   * Cập nhật post
   * @param {string} postId - ID của post
   * @param {Object} postData - Dữ liệu cần update
   * @returns {Promise<Object>} Updated post
   */
  async updatePost(postId, postData) {
    try {
      const response = await api.put(
        BACKEND_API.community.updatePost(postId),
        {
          ...postData,
          updatedAt: new Date().toISOString(),
        }
      );
      return response;
    } catch (error) {
      console.error('Error updating post:', error);
      throw error;
    }
  },

  /**
   * Xóa post
   * @param {string} postId - ID của post
   * @returns {Promise<Object>} Delete result
   */
  async deletePost(postId) {
    try {
      const response = await api.delete(BACKEND_API.community.deletePost(postId));
      return response;
    } catch (error) {
      console.error('Error deleting post:', error);
      throw error;
    }
  },

  // ============================================
  // COMMENTS
  // ============================================

  /**
   * Lấy comments của một post
   * @param {string} postId - ID của post
   * @param {Object} params - Query parameters
   * @returns {Promise<Array>} List of comments
   */
  async getComments(postId, params = {}) {
    try {
      const response = await api.get(
        BACKEND_API.community.comments(postId),
        { params }
      );
      return response;
    } catch (error) {
      console.error('Error fetching comments:', error);
      throw error;
    }
  },

  /**
   * Thêm comment vào post
   * @param {string} postId - ID của post
   * @param {Object} commentData
   * @param {string} commentData.content - Nội dung comment
   * @param {string} commentData.parentId - ID của comment cha (nếu là reply)
   * @returns {Promise<Object>} Created comment
   */
  async addComment(postId, commentData) {
    try {
      const response = await api.post(
        BACKEND_API.community.addComment(postId),
        {
          ...commentData,
          createdAt: new Date().toISOString(),
          likesCount: 0,
        }
      );
      return response;
    } catch (error) {
      console.error('Error adding comment:', error);
      throw error;
    }
  },

  /**
   * Xóa comment
   * @param {string} postId - ID của post
   * @param {string} commentId - ID của comment
   * @returns {Promise<Object>} Delete result
   */
  async deleteComment(postId, commentId) {
    try {
      const response = await api.delete(
        BACKEND_API.community.deleteComment(postId, commentId)
      );
      return response;
    } catch (error) {
      console.error('Error deleting comment:', error);
      throw error;
    }
  },

  // ============================================
  // REACTIONS (LIKES)
  // ============================================

  /**
   * Like một post
   * @param {string} postId - ID của post
   * @returns {Promise<Object>} Like result
   */
  async likePost(postId) {
    try {
      const response = await api.post(BACKEND_API.community.likePost(postId), {
        likedAt: new Date().toISOString(),
      });
      return response;
    } catch (error) {
      console.error('Error liking post:', error);
      throw error;
    }
  },

  /**
   * Unlike một post
   * @param {string} postId - ID của post
   * @returns {Promise<Object>} Unlike result
   */
  async unlikePost(postId) {
    try {
      const response = await api.delete(BACKEND_API.community.unlikePost(postId));
      return response;
    } catch (error) {
      console.error('Error unliking post:', error);
      throw error;
    }
  },

  // ============================================
  // POST CATEGORIES
  // ============================================

  /**
   * Lấy danh sách categories
   * @returns {Array} Post categories
   */
  getCategories() {
    return [
      {
        value: 'story',
        label: 'Câu chuyện',
        description: 'Chia sẻ câu chuyện cá nhân',
        icon: '📖',
        color: '#2196F3',
      },
      {
        value: 'question',
        label: 'Câu hỏi',
        description: 'Đặt câu hỏi cho cộng đồng',
        icon: '❓',
        color: '#FF9800',
      },
      {
        value: 'tip',
        label: 'Mẹo hay',
        description: 'Chia sẻ mẹo và kinh nghiệm',
        icon: '💡',
        color: '#4CAF50',
      },
      {
        value: 'support',
        label: 'Hỗ trợ',
        description: 'Cần sự hỗ trợ từ cộng đồng',
        icon: '🤝',
        color: '#9C27B0',
      },
      {
        value: 'success',
        label: 'Thành công',
        description: 'Chia sẻ thành tựu',
        icon: '🎉',
        color: '#FFEB3B',
      },
      {
        value: 'challenge',
        label: 'Thử thách',
        description: 'Đang gặp khó khăn',
        icon: '⚡',
        color: '#F44336',
      },
    ];
  },

  /**
   * Get category info
   * @param {string} categoryValue - Category value
   * @returns {Object} Category info
   */
  getCategoryInfo(categoryValue) {
    const categories = this.getCategories();
    return categories.find(c => c.value === categoryValue) || categories[0];
  },

  // ============================================
  // HELPER FUNCTIONS
  // ============================================

  /**
   * Format thời gian đăng post
   * @param {string} timestamp - ISO timestamp
   * @returns {string} Formatted time
   */
  formatPostTime(timestamp) {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffMs = now - postTime;
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMinutes < 1) return 'Vừa xong';
    if (diffMinutes < 60) return `${diffMinutes} phút trước`;
    if (diffHours < 24) return `${diffHours} giờ trước`;
    if (diffDays < 7) return `${diffDays} ngày trước`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} tuần trước`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} tháng trước`;
    return `${Math.floor(diffDays / 365)} năm trước`;
  },

  /**
   * Validate post content
   * @param {Object} postData - Post data
   * @returns {Object} Validation result
   */
  validatePost(postData) {
    const errors = [];

    if (!postData.title || postData.title.trim().length < 5) {
      errors.push('Tiêu đề phải có ít nhất 5 ký tự');
    }

    if (postData.title && postData.title.length > 200) {
      errors.push('Tiêu đề không được quá 200 ký tự');
    }

    if (!postData.content || postData.content.trim().length < 10) {
      errors.push('Nội dung phải có ít nhất 10 ký tự');
    }

    if (postData.content && postData.content.length > 5000) {
      errors.push('Nội dung không được quá 5000 ký tự');
    }

    if (!postData.category) {
      errors.push('Vui lòng chọn danh mục');
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  },

  /**
   * Search posts
   * @param {string} query - Search query
   * @param {Object} filters - Additional filters
   * @returns {Promise<Array>} Search results
   */
  async searchPosts(query, filters = {}) {
    try {
      const response = await api.get(BACKEND_API.community.posts, {
        params: {
          q: query,
          ...filters,
        },
      });
      return response;
    } catch (error) {
      console.error('Error searching posts:', error);
      throw error;
    }
  },

  /**
   * Get trending posts
   * @param {number} limit - Number of posts
   * @returns {Promise<Array>} Trending posts
   */
  async getTrendingPosts(limit = 10) {
    try {
      const response = await api.get(BACKEND_API.community.posts, {
        params: {
          sort: 'trending',
          limit,
        },
      });
      return response;
    } catch (error) {
      console.error('Error fetching trending posts:', error);
      throw error;
    }
  },

  /**
   * Get user's posts
   * @param {string} userId - User ID (optional, defaults to current user)
   * @returns {Promise<Array>} User's posts
   */
  async getUserPosts(userId = 'me') {
    try {
      const response = await api.get(BACKEND_API.community.posts, {
        params: {
          userId,
        },
      });
      return response;
    } catch (error) {
      console.error('Error fetching user posts:', error);
      throw error;
    }
  },

  // ============================================
  // MODERATION
  // ============================================

  /**
   * Report post
   * @param {string} postId - ID của post
   * @param {Object} reportData
   * @param {string} reportData.reason - Lý do report
   * @param {string} reportData.details - Chi tiết
   * @returns {Promise<Object>} Report result
   */
  async reportPost(postId, reportData) {
    try {
      const response = await api.post(`/community/posts/${postId}/report`, {
        ...reportData,
        reportedAt: new Date().toISOString(),
      });
      return response;
    } catch (error) {
      console.error('Error reporting post:', error);
      throw error;
    }
  },

  /**
   * Report comment
   * @param {string} postId - ID của post
   * @param {string} commentId - ID của comment
   * @param {Object} reportData - Report data
   * @returns {Promise<Object>} Report result
   */
  async reportComment(postId, commentId, reportData) {
    try {
      const response = await api.post(
        `/community/posts/${postId}/comments/${commentId}/report`,
        {
          ...reportData,
          reportedAt: new Date().toISOString(),
        }
      );
      return response;
    } catch (error) {
      console.error('Error reporting comment:', error);
      throw error;
    }
  },
};

// Export default
export default communityService;
