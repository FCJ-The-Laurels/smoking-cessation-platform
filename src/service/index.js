/**
 * Services Index
 * Centralized export cho tất cả services
 * 
 * Usage:
 * import { userService, smokingProfileService, communityService } from '@/service';
 */

// Import all services
export { default as userService } from './user.service';
export { default as smokingProfileService } from './smoking-profile.service';
export { default as dailyProgressService } from './daily-progress.service';
export { default as healthMetricsService } from './health-metrics.service';
export { default as goalsService } from './goals.service';
export { default as journalService } from './journal.service';
export { default as achievementsService } from './achievements.service';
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
  smokingProfile: require('./smoking-profile.service').default,
  dailyProgress: require('./daily-progress.service').default,
  healthMetrics: require('./health-metrics.service').default,
  goals: require('./goals.service').default,
  journal: require('./journal.service').default,
  achievements: require('./achievements.service').default,
  community: require('./community.service').default,
  auth: require('./auth-service').default,
};

export default services;
