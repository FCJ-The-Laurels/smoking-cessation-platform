/**
 * Logger utility - Tự động tắt logs trong production
 * Chỉ hiển thị logs khi:
 * - Đang ở development mode
 * - Hoặc VITE_DEBUG_MODE=true
 */

const isDevelopment = import.meta.env.MODE === 'development';
const isDebugEnabled = import.meta.env.VITE_DEBUG_MODE === 'true';

// Chỉ log khi đang dev hoặc debug mode được bật
const shouldLog = isDevelopment || isDebugEnabled;

/**
 * Custom logger với các methods tương tự console
 */
export const logger = {
  /**
   * Log thông tin debug
   */
  log: (...args) => {
    if (shouldLog) {
      console.log(...args);
    }
  },

  /**
   * Log thông tin chung
   */
  info: (...args) => {
    if (shouldLog) {
      console.info(...args);
    }
  },

  /**
   * Log cảnh báo
   */
  warn: (...args) => {
    if (shouldLog) {
      console.warn(...args);
    }
  },

  /**
   * Log lỗi - LUÔN hiển thị ngay cả trong production
   */
  error: (...args) => {
    console.error(...args);
  },

  /**
   * Log debug với prefix
   */
  debug: (context, ...args) => {
    if (shouldLog) {
      console.log(`🔍 [${context}]`, ...args);
    }
  },

  /**
   * Log success với emoji
   */
  success: (context, ...args) => {
    if (shouldLog) {
      console.log(`✅ [${context}]`, ...args);
    }
  },

  /**
   * Log warning với emoji
   */
  warning: (context, ...args) => {
    if (shouldLog) {
      console.warn(`⚠️ [${context}]`, ...args);
    }
  },

  /**
   * Log error với emoji và context
   */
  fail: (context, ...args) => {
    console.error(`❌ [${context}]`, ...args);
  },

  /**
   * Group logs
   */
  group: (label) => {
    if (shouldLog) {
      console.group(label);
    }
  },

  groupEnd: () => {
    if (shouldLog) {
      console.groupEnd();
    }
  },

  /**
   * Log table
   */
  table: (data) => {
    if (shouldLog) {
      console.table(data);
    }
  },

  /**
   * Time measurement
   */
  time: (label) => {
    if (shouldLog) {
      console.time(label);
    }
  },

  timeEnd: (label) => {
    if (shouldLog) {
      console.timeEnd(label);
    }
  },
};

/**
 * Export check để các component có thể tự kiểm tra
 */
export const isLoggingEnabled = shouldLog;

/**
 * Default export
 */
export default logger;
