/**
 * Content Type Detector
 * 
 * Detects content type from JSONB payload based on SQL content_modules structure
 * 
 * Content types based on module type and payload:
 * - TASK + payload.quiz → QUIZ component
 * - AUDIO + payload.watch → AUDIO component  
 * - EDU + payload.read → READ component
 * - WARM + payload.title/message → WARM component
 */

/**
 * Detect content type from module type and payload JSONB
 * @param {string} moduleType - Module type: 'TASK' | 'AUDIO' | 'EDU' | 'WARM'
 * @param {Object} payload - Payload JSONB object from database
 * @returns {string} Content type: 'QUIZ' | 'AUDIO' | 'READ' | 'WARM'
 */
export function detectContentType(moduleType, payload) {
  if (!payload || typeof payload !== 'object') {
    return 'READ'; // Default fallback
  }

  switch (moduleType) {
    case 'TASK':
      // TASK với quiz.question → QUIZ component
      if (payload.quiz && payload.quiz.question) {
        return 'QUIZ';
      }
      // TASK khác → JOURNAL (fallback)
      return 'JOURNAL';

    case 'AUDIO':
      // AUDIO với watch URL → AUDIO component
      if (payload.watch) {
        return 'AUDIO';
      }
      return 'AUDIO'; // Default for AUDIO type

    case 'EDU':
      // EDU với read URL → READ component
      if (payload.read) {
        return 'READ';
      }
      return 'READ'; // Default for EDU type

    case 'WARM':
      // WARM với title hoặc message → WARM component
      if (payload.title || payload.message) {
        return 'WARM';
      }
      return 'WARM'; // Default for WARM type

    default:
      return 'READ';
  }
}

/**
 * Get content type from module object
 * @param {Object} module - Module object with moduleType and content/payload
 * @returns {string} Content type
 */
export function getContentTypeFromModule(module) {
  if (!module) return 'READ';
  
  // Support both 'content' and 'payload' field names
  const payload = module.content || module.payload || {};
  
  return detectContentType(module.moduleType, payload);
}

export default detectContentType;
