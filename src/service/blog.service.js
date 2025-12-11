/**
 * Blog Service
 * Service for managing blog operations with complete API integration
 * Based on API_AND_DTO_DOCUMENTATION.md
 */

import { api } from './api-client.js';
import apiConfig from '../config/api.config.js';

// Base URL from environment or default to localhost
const BASE_URL = apiConfig.BASE_URLS.backend || 'http://localhost:8080';

/**
 * Blog Service with full CRUD operations and pagination support
 */
export const blogService = {
  /**
   * Create a new blog post
   * @param {Object} params
   * @param {string} params.title - Blog title (max 200 characters)
   * @param {string} params.content - Blog content
   * @param {string} params.imageUrl - Optional image URL
   * @returns {Promise<BlogDTO>} Created blog
   * @note User ID is auto-injected by API Gateway from token
   */
  async createBlog({ title, content, imageUrl }) {
    try {
      // api.post() automatically adds Authorization header
      // API Gateway extracts X-User-Id from token (context.authorizer.claims.sub)
      const data = await api.post('/blogs/create', {
        title,
        content,
        imageUrl
      });

      return data;
    } catch (error) {
      console.error('Create blog error:', error);
      throw error;
    }
  },

  /**
   * Get a specific blog by ID
   * @param {string} id - Blog ID
   * @returns {Promise<BlogDTO>} Blog data
   */
  async getBlogById(id) {
    try {
      const data = await api.get(`/blogs/${id}/search-by-id`);
      return data;
    } catch (error) {
      console.error('Get blog by ID error:', error);
      throw error;
    }
  },

  /**
   * Get blog in display format with author information
   * @param {string} id - Blog ID
   * @returns {Promise<BlogDisplay>} Blog display data with author info
   */
  async getBlogDisplay(id) {
    try {
      const data = await api.get(`/blogs/${id}/display`);
      return data;
    } catch (error) {
      console.error('Get blog display error:', error);
      throw error;
    }
  },

  /**
   * Get all blogs
   * @returns {Promise<BlogDTO[]>} List of all blogs
   */
  async getAllBlogs() {
    try {
      const response = await fetch(`${BASE_URL}/blogs`);

      if (!response.ok) {
        throw new Error('Failed to fetch blogs');
      }

      return await response.json();
    } catch (error) {
      console.error('Get all blogs error:', error);
      throw error;
    }
  },

  /**
   * Get blogs by author
   * @param {string} authorId - Author user ID
   * @returns {Promise<BlogDTO[]>} List of author's blogs
   */
  async getBlogsByAuthor(authorId) {
    try {
      const response = await fetch(`${BASE_URL}/blogs/author/${authorId}`);

      if (!response.ok) {
        throw new Error('Failed to fetch author blogs');
      }

      return await response.json();
    } catch (error) {
      console.error('Get blogs by author error:', error);
      throw error;
    }
  },

  /**
   * Search blogs by title
   * @param {string} title - Search keyword
   * @returns {Promise<BlogDTO[]>} Matching blogs
   */
  async searchByTitle(title) {
    try {
      const response = await fetch(
        `${BASE_URL}/blogs/search-by-title?title=${encodeURIComponent(title)}`
      );

      if (!response.ok) {
        throw new Error('Search failed');
      }

      return await response.json();
    } catch (error) {
      console.error('Search by title error:', error);
      throw error;
    }
  },

  /**
   * Update an existing blog post
   * @param {string} id - Blog ID
   * @param {Object} data
   * @param {string} data.title - Updated title
   * @param {string} data.content - Updated content
   * @param {string} data.imageUrl - Updated image URL
   * @returns {Promise<BlogDTO>} Updated blog
   */
  async updateBlog(id, { title, content, imageUrl }) {
    try {
      const data = await api.put(`/blogs/${id}/update-blog`, {
        title,
        content,
        imageUrl
      });

      return data;
    } catch (error) {
      console.error('Update blog error:', error);
      throw error;
    }
  },

  /**
   * Delete a blog post
   * @param {string} id - Blog ID
   * @returns {Promise<boolean>} Success status
   */
  async deleteBlog(id) {
    try {
      await api.delete(`/blogs/${id}`);
      return true;
    } catch (error) {
      console.error('Delete blog error:', error);
      throw error;
    }
  },

  /**
   * Get paginated blogs (offset-based pagination)
   * Best for page number navigation (1, 2, 3...)
   * @param {number} page - Page number (0-based)
   * @param {number} size - Items per page
   * @returns {Promise<BlogPageResponse>} Paginated response with id, authorName, etc.
   */
  async getPaginated(page = 0, size = 10) {
    try {
      const data = await api.get(`/blogs/newest/paginated?page=${page}&size=${size}`);
      return data;
    } catch (error) {
      console.error('Get paginated blogs error:', error);
      throw error;
    }
  },

  /**
   * Get blogs with cursor pagination (infinite scroll)
   * Best for continuous loading like Facebook feed
   * @param {string} cursor - Cursor from previous response
   * @param {number} size - Number of items to fetch
   * @returns {Promise<BlogCursorResponse>} Cursor response
   */
  async getFeed(cursor = null, size = 10) {
    try {
      const url = cursor
        ? `${BASE_URL}/blogs/feed?cursor=${encodeURIComponent(cursor)}&size=${size}`
        : `${BASE_URL}/blogs/feed?size=${size}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Failed to fetch blog feed');
      }

      return await response.json();
    } catch (error) {
      console.error('Get blog feed error:', error);
      throw error;
    }
  },

  /**
   * Get newest blogs with offset pagination
   * Returns blogs in display format with author information
   * @param {number} page - Page number (0-based)
   * @param {number} size - Items per page
   * @returns {Promise<BlogPageResponse>} Paginated newest blogs
   */
  async getNewestPaginated(page = 0, size = 10) {
    try {
      const response = await fetch(
        `${BASE_URL}/blogs/newest/paginated?page=${page}&size=${size}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch newest blogs');
      }

      return await response.json();
    } catch (error) {
      console.error('Get newest paginated error:', error);
      throw error;
    }
  },

  /**
   * Get newest blogs with cursor pagination
   * Best for infinite scroll of newest blogs
   * @param {string} cursor - Cursor from previous response
   * @param {number} size - Number of items to fetch
   * @returns {Promise<CursorPageDTO>} Cursor response with newest blogs
   */
  async getNewestCursor(cursor = null, size = 10) {
    try {
      const url = cursor
        ? `${BASE_URL}/blogs/newest/cursor?cursor=${encodeURIComponent(cursor)}&size=${size}`
        : `${BASE_URL}/blogs/newest/cursor?size=${size}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Failed to fetch newest blogs with cursor');
      }

      return await response.json();
    } catch (error) {
      console.error('Get newest cursor error:', error);
      throw error;
    }
  },
};

/**
 * Backward compatibility aliases
 * @deprecated Use new method names instead
 */
export default {
  ...blogService,
  // Old name -> New name mappings
  getBlog: blogService.getBlogById,
  getByAuthor: blogService.getBlogsByAuthor,
  getNewest: blogService.getNewestPaginated,
};
