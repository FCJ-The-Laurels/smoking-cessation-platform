/**
 * Services Index
 * Centralized export cho tất cả services
 * 
 * Usage:
 * import { userService, smokingProfileService, communityService } from '@/service';
 */

// Import all services
export { default as userService } from './user.service';
export { default as communityService } from './community.service';
export { default as authService } from './auth-service';

// Export API client
export { default as apiClient, api } from './api-client';

// Export factory function for Dependency Injection
export { createApiClient } from './api-client';

/**
 * Service Collection Object
 * Sử dụng khi cần import tất cả services một lần
 *
 * Usage:
 * import services from '@/service';
 * services.userService.getProfile();
 */
const services = {
  user: require('./user.service').default,
  community: require('./community.service').default,
  auth: require('./auth-service').default,
};

export default services;
