/**
 * Permission & Role Management Utilities
 *
 * Provides helper functions to check user roles and permissions
 * based on Cognito Groups stored in JWT tokens.
 */

/**
 * Decode JWT token manually (no external library needed)
 * @param {string} token - JWT token
 * @returns {Object|null} Decoded token payload
 */
const decodeJWT = (token) => {
  try {
    if (!token) return null;

    const parts = token.split('.');
    if (parts.length !== 3) return null;

    const payload = parts[1];
    const decoded = JSON.parse(atob(payload));
    return decoded;
  } catch (error) {
    console.error('Error decoding JWT:', error);
    return null;
  }
};

/**
 * Lấy ID Token từ cookie
 * @returns {string|null}
 */
const getIdToken = () => {
  const nameEQ = 'idToken=';
  const cookies = document.cookie.split(';');

  for (const cookie of cookies) {
    const trimmedCookie = cookie.trim();
    if (trimmedCookie.startsWith(nameEQ)) {
      return decodeURIComponent(trimmedCookie.substring(nameEQ.length));
    }
  }
  return null;
};

/**
 * Lấy danh sách groups của user từ JWT token
 * @returns {string[]} Array of group names
 */
export const getUserGroups = () => {
  try {
    const idToken = getIdToken();
    if (!idToken) return [];

    const decoded = decodeJWT(idToken);
    if (!decoded) return [];

    return decoded['cognito:groups'] || [];
  } catch (error) {
    console.error('Error getting user groups:', error);
    return [];
  }
};

/**
 * Lấy primary role của user (group có precedence cao nhất)
 * Priority: admin > coach > customer
 * @returns {string|null} Role name or null if not authenticated
 */
export const getUserRole = () => {
  try {
    const groups = getUserGroups();

    // Check theo thứ tự ưu tiên
    if (groups.includes('admin')) return 'admin';
    if (groups.includes('coach')) return 'coach';
    if (groups.includes('customer')) return 'customer';

    // Default role nếu user không có group
    return 'customer';
  } catch (error) {
    console.error('Error getting user role:', error);
    return null;
  }
};

/**
 * Check xem user có role cụ thể không
 * @param {string} role - Role to check
 * @returns {boolean}
 */
export const hasRole = (role) => {
  const userRole = getUserRole();
  return userRole === role;
};

/**
 * Check xem user có một trong các roles không
 * @param {string[]} roles - Array of roles to check
 * @returns {boolean}
 */
export const hasAnyRole = (roles) => {
  const userRole = getUserRole();
  return roles.includes(userRole);
};

/**
 * Check xem user có role ít nhất bằng minRole không
 * Hierarchy: admin (3) > coach (2) > customer (1)
 * @param {string} minRole - Minimum role required
 * @returns {boolean}
 */
export const hasMinRole = (minRole) => {
  const userRole = getUserRole();
  const hierarchy = {
    admin: 3,
    coach: 2,
    customer: 1
  };

  const userLevel = hierarchy[userRole] || 0;
  const requiredLevel = hierarchy[minRole] || 0;

  return userLevel >= requiredLevel;
};

/**
 * Get full user info từ ID token
 * @returns {Object|null} User info object
 */
export const getCurrentUserInfo = () => {
  try {
    const idToken = getIdToken();
    if (!idToken) return null;

    const decoded = decodeJWT(idToken);
    if (!decoded) return null;

    return {
      id: decoded.sub,
      email: decoded.email,
      emailVerified: decoded.email_verified === true || decoded.email_verified === 'true',
      username: decoded['cognito:username'],
      name: decoded.name,
      role: getUserRole(),
      groups: getUserGroups(),
      authTime: decoded.auth_time,
      exp: decoded.exp,
      iat: decoded.iat
    };
  } catch (error) {
    console.error('Error getting current user info:', error);
    return null;
  }
};

/**
 * Check xem user có authenticated không
 * @returns {boolean}
 */
export const isAuthenticated = () => {
  const idToken = getIdToken();
  if (!idToken) return false;

  const decoded = decodeJWT(idToken);
  if (!decoded) return false;

  // Check token expiry
  const now = Math.floor(Date.now() / 1000);
  return decoded.exp > now;
};

/**
 * Permission matrix - Define what each role can do
 */
export const PERMISSIONS = {
  // Profile permissions
  VIEW_OWN_PROFILE: ['customer', 'coach', 'admin'],
  EDIT_OWN_PROFILE: ['customer', 'coach', 'admin'],
  VIEW_ANY_PROFILE: ['coach', 'admin'],
  EDIT_ANY_PROFILE: ['admin'],
  DELETE_PROFILE: ['admin'],

  // Community permissions
  VIEW_COMMUNITY: ['customer', 'coach', 'admin'],
  CREATE_POST: ['customer', 'coach', 'admin'],
  EDIT_OWN_POST: ['customer', 'coach', 'admin'],
  DELETE_OWN_POST: ['customer', 'coach', 'admin'],
  DELETE_ANY_POST: ['coach', 'admin'],
  MODERATE_COMMUNITY: ['coach', 'admin'],

  // Coach permissions
  VIEW_ASSIGNED_USERS: ['coach', 'admin'],
  MESSAGE_USERS: ['coach', 'admin'],
  CREATE_CONTENT: ['coach', 'admin'],
  VIEW_USER_PROGRESS: ['coach', 'admin'],

  // Admin permissions
  VIEW_ALL_USERS: ['admin'],
  MANAGE_COACHES: ['admin'],
  MANAGE_ROLES: ['admin'],
  SYSTEM_SETTINGS: ['admin'],
  VIEW_ANALYTICS: ['admin'],
  DELETE_USERS: ['admin'],
};

/**
 * Check xem user có permission cụ thể không
 * @param {string} permission - Permission key from PERMISSIONS object
 * @returns {boolean}
 */
export const hasPermission = (permission) => {
  const allowedRoles = PERMISSIONS[permission];
  if (!allowedRoles) {
    console.warn(`Permission '${permission}' not found in PERMISSIONS`);
    return false;
  }

  return hasAnyRole(allowedRoles);
};

/**
 * Get display name cho role
 * @param {string} role - Role name
 * @returns {string} Display name
 */
export const getRoleDisplayName = (role) => {
  const displayNames = {
    admin: 'Quản trị viên',
    coach: 'Huấn luyện viên',
    customer: 'Người dùng'
  };

  return displayNames[role] || role;
};

/**
 * Get role badge color (for UI)
 * @param {string} role - Role name
 * @returns {string} Color class or hex
 */
export const getRoleBadgeColor = (role) => {
  const colors = {
    admin: '#e74c3c', // Red
    coach: '#3498db', // Blue
    customer: '#2ecc71' // Green
  };

  return colors[role] || '#95a5a6';
};

// Export all as default object for convenience
export default {
  getUserGroups,
  getUserRole,
  hasRole,
  hasAnyRole,
  hasMinRole,
  getCurrentUserInfo,
  isAuthenticated,
  hasPermission,
  getRoleDisplayName,
  getRoleBadgeColor,
  PERMISSIONS
};
