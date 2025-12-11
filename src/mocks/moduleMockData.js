/**
 * Mock Module Data for Smoking Cessation Program
 *
 * This file contains mock moduleCode and moduleVersion data for demo purposes.
 * These values should be returned by the backend in the daily tasks/program steps API.
 *
 * Based on API response structure:
 * {
 *   "id": "uuid-step-assignment",
 *   "moduleCode": "EDU_NRT_GUIDE",
 *   "moduleVersion": "1.0",
 *   "stepNo": 1,
 *   "title": "...",
 *   "status": "PENDING"
 * }
 */

/**
 * Module Code Categories:
 * - EDU_* : Educational content (reading articles)
 * - PSY_* : Psychological support content
 * - HEALTH_* : Health tracking and monitoring
 * - EXERCISE_* : Physical exercises
 * - MEDITATION_* : Relaxation and meditation
 * - NRT_* : Nicotine Replacement Therapy guides
 * - TRIGGER_* : Trigger management strategies
 * - RELAPSE_* : Relapse prevention techniques
 */

export const MODULE_CATEGORIES = {
  EDUCATION: 'EDU',
  PSYCHOLOGY: 'PSY',
  HEALTH: 'HEALTH',
  EXERCISE: 'EXERCISE',
  MEDITATION: 'MEDITATION',
  NRT: 'NRT',
  TRIGGER: 'TRIGGER',
  RELAPSE: 'RELAPSE',
  JOURNAL: 'JOURNAL',
  QUIZ: 'QUIZ',
};

/**
 * Complete module catalog for 30-day, 60-day, and 90-day programs
 * Format matches SQL content_modules table structure:
 * - moduleCode: Unique identifier (kept from original)
 * - moduleType: TASK, AUDIO, EDU, WARM (matches SQL format)
 * - version: Version number
 * - language: Language code (default 'vi')
 * - estimatedMinutes: Estimated time to complete
 * - content: JSON object with type-specific fields (quiz, watch, read, title)
 * - title: Display title
 * - description: Description text
 * - category: Category for filtering
 * - difficulty: BEGINNER, INTERMEDIATE, ADVANCED
 */
export const MODULE_CATALOG = {
  // === WEEK 1: Preparation Phase ===
  'EDU_HEALTH_IMPACTS': {
    moduleCode: 'EDU_HEALTH_IMPACTS',
    moduleType: 'EDU',
    version: '2.1',
    language: 'vi',
    estimatedMinutes: 10,
    content: {
      read: 'https://nhathuoclongchau.com.vn/bai-viet/mach-ban-nhung-cach-cai-thuoc-la-hieu-qua-tai-nha-52388.html',
    },
    title: 'Tác hại của thuốc lá đến sức khỏe',
    description: 'Hiểu rõ về tác động tiêu cực của thuốc lá đến cơ thể',
    category: 'EDUCATION',
    difficulty: 'BEGINNER',
  },

  'EDU_BENEFITS_QUITTING': {
    moduleCode: 'EDU_BENEFITS_QUITTING',
    moduleType: 'EDU',
    version: '2.0',
    language: 'vi',
    estimatedMinutes: 8,
    content: {
      read: 'https://trungtamthuoc.com/bai-viet/lam-the-nao-de-cai-thuoc-la',
    },
    title: 'Lợi ích khi cai thuốc',
    description: 'Timeline phục hồi sức khỏe sau khi cai thuốc',
    category: 'EDUCATION',
    difficulty: 'BEGINNER',
  },

  'PSY_MOTIVATION_BUILD': {
    moduleCode: 'PSY_MOTIVATION_BUILD',
    moduleType: 'EDU',
    version: '1.5',
    language: 'vi',
    estimatedMinutes: 12,
    content: {
      read: 'https://dochieunguvan.com/doc-hieu-van-ban-tac-hai-cua-thuoc-la-doi-voi-moi-truong-va-suc-khoe',
    },
    title: 'Xây dựng động lực cai thuốc',
    description: 'Kỹ thuật tìm và duy trì động lực bên trong',
    category: 'PSYCHOLOGY',
    difficulty: 'BEGINNER',
  },

  'EDU_NRT_GUIDE': {
    moduleCode: 'EDU_NRT_GUIDE',
    moduleType: 'EDU',
    version: '3.0',
    language: 'vi',
    estimatedMinutes: 15,
    content: {
      read: 'https://www.msdmanuals.com/vi/professional/đối-tượng-đặc-biệt/sử-dụng-thuốc-lá/cai-thuốc-lá',
    },
    title: 'Hướng dẫn liệu pháp thay thế Nicotine',
    description: 'Cách sử dụng miếng dán, kẹo cao su, thuốc xịt nicotine',
    category: 'EDUCATION',
    difficulty: 'INTERMEDIATE',
  },

  // === NEW: Backend-specific task codes ===
  'TASK_URGELOG_4D': {
    moduleCode: 'TASK_URGELOG_4D',
    moduleType: 'TASK',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 10,
    content: {
      quiz: {
        question: 'Ghi lại cơn thèm thuốc và áp dụng kỹ thuật 4D: Delay (Trì hoãn), Deep breath (Thở sâu), Drink water (Uống nước), Do something (Làm việc khác)',
      },
    },
    title: 'Ghi nhật ký cơn thèm - Kỹ thuật 4D',
    description: 'Ghi lại cơn thèm thuốc và áp dụng kỹ thuật 4D: Delay (Trì hoãn), Deep breath (Thở sâu), Drink water (Uống nước), Do something (Làm việc khác)',
    category: 'JOURNAL',
    difficulty: 'BEGINNER',
  },

  'TASK_CBT_REAL_CASE': {
    moduleCode: 'TASK_CBT_REAL_CASE',
    moduleType: 'EDU',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 15,
    content: {
      read: 'https://vnexpress.net/luu-y-khi-cai-thuoc-la-4931745.html',
    },
    title: 'Trị liệu nhận thức hành vi (CBT)',
    description: 'Học cách nhận diện và thay đổi các suy nghĩ tiêu cực về thuốc lá thông qua tình huống thực tế',
    category: 'PSYCHOLOGY',
    difficulty: 'INTERMEDIATE',
  },

  'TASK_JOURNAL_MANTRA': {
    moduleCode: 'TASK_JOURNAL_MANTRA',
    moduleType: 'TASK',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 10,
    content: {
      quiz: {
        question: 'Tạo câu thần chú (mantra) riêng để tự động viên và duy trì động lực cai thuốc',
      },
    },
    title: 'Viết mantra cá nhân',
    description: 'Tạo câu thần chú (mantra) riêng để tự động viên và duy trì động lực cai thuốc',
    category: 'JOURNAL',
    difficulty: 'BEGINNER',
  },

  'TRIGGER_IDENTIFICATION': {
    moduleCode: 'TRIGGER_IDENTIFICATION',
    moduleType: 'TASK',
    version: '1.2',
    language: 'vi',
    estimatedMinutes: 20,
    content: {
      title: 'Nhận diện các yếu tố kích hoạt',
    },
    title: 'Nhận diện các yếu tố kích hoạt',
    description: 'Xác định tình huống, cảm xúc, người khiến bạn muốn hút thuốc',
    category: 'TRIGGER',
    difficulty: 'INTERMEDIATE',
  },

  'MEDITATION_BASIC_BREATHING': {
    moduleCode: 'MEDITATION_BASIC_BREATHING',
    moduleType: 'AUDIO',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 5,
    content: {
      watch: 'https://www.youtube.com/watch?v=sEvGwOa-tHE&t=7s',
    },
    title: 'Kỹ thuật thở cơ bản',
    description: 'Hướng dẫn thở sâu để giảm căng thẳng và cơn thèm',
    category: 'MEDITATION',
    difficulty: 'BEGINNER',
  },

  'JOURNAL_DAY1': {
    moduleCode: 'JOURNAL_DAY1',
    moduleType: 'TASK',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 10,
    content: {
      quiz: {
        question: 'Ghi lại cảm xúc và quyết tâm của bạn',
      },
    },
    title: 'Nhật ký ngày đầu tiên',
    description: 'Ghi lại cảm xúc và quyết tâm của bạn',
    category: 'JOURNAL',
    difficulty: 'BEGINNER',
  },

  // === WEEK 2: Active Quit Phase ===
  'PSY_CRAVING_MANAGEMENT': {
    moduleCode: 'PSY_CRAVING_MANAGEMENT',
    moduleType: 'EDU',
    version: '2.2',
    language: 'vi',
    estimatedMinutes: 15,
    content: {
      read: 'https://moha.gov.vn/chuyen-doi-so/tin-tuc/Pages/listbnv.aspx?CateID=611&ItemID=55646',
    },
    title: 'Quản lý cơn thèm thuốc',
    description: 'Kỹ thuật "Sóng cơn thèm" và 4D (Delay, Deep breath, Drink, Distract)',
    category: 'PSYCHOLOGY',
    difficulty: 'INTERMEDIATE',
  },

  'EXERCISE_CARDIO_LIGHT': {
    moduleCode: 'EXERCISE_CARDIO_LIGHT',
    moduleType: 'TASK',
    version: '1.1',
    language: 'vi',
    estimatedMinutes: 15,
    content: {
      title: 'Bài tập tim mạch nhẹ',
    },
    title: 'Bài tập tim mạch nhẹ',
    description: 'Đi bộ nhanh 15 phút để giảm cơn thèm',
    category: 'EXERCISE',
    difficulty: 'BEGINNER',
  },

  'HEALTH_HYDRATION': {
    moduleCode: 'HEALTH_HYDRATION',
    moduleType: 'EDU',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 5,
    content: {
      read: 'https://www.cdc.gov/tobacco/about/index.html',
    },
    title: 'Uống nước đủ để giải độc',
    description: 'Lợi ích của việc uống đủ 2-3 lít nước mỗi ngày',
    category: 'HEALTH',
    difficulty: 'BEGINNER',
  },

  'TRIGGER_AVOID_STRATEGY': {
    moduleCode: 'TRIGGER_AVOID_STRATEGY',
    moduleType: 'EDU',
    version: '1.3',
    language: 'vi',
    estimatedMinutes: 10,
    content: {
      read: 'https://hellodoctors.vn/nghien-thuoc-la/cai-nghien-thuoc-la-thanh-cong-giup-cai-thien-suc-khoe-nhu-the-nao.html',
    },
    title: 'Chiến lược tránh trigger',
    description: 'Kế hoạch hành động khi gặp tình huống kích hoạt',
    category: 'TRIGGER',
    difficulty: 'INTERMEDIATE',
  },

  'MEDITATION_BODY_SCAN': {
    moduleCode: 'MEDITATION_BODY_SCAN',
    moduleType: 'AUDIO',
    version: '1.1',
    language: 'vi',
    estimatedMinutes: 10,
    content: {
      watch: 'https://www.youtube.com/watch?v=wCzrukxBdFQ',
    },
    title: 'Thiền quét cơ thể',
    description: 'Nhận biết và giải tỏa căng thẳng trong cơ thể',
    category: 'MEDITATION',
    difficulty: 'INTERMEDIATE',
  },

  'PSY_STRESS_ALTERNATIVES': {
    moduleCode: 'PSY_STRESS_ALTERNATIVES',
    moduleType: 'EDU',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 12,
    content: {
      read: 'https://baovanhoa.vn/doi-song/tieng-noi-cua-y-bac-si-co-suc-nang-trong-viec-cai-thuoc-la-136168.html',
    },
    title: 'Thay thế thuốc lá khi stress',
    description: '10 cách giảm stress không cần thuốc lá',
    category: 'PSYCHOLOGY',
    difficulty: 'INTERMEDIATE',
  },

  'QUIZ_WEEK2_CHECKIN': {
    moduleCode: 'QUIZ_WEEK2_CHECKIN',
    moduleType: 'TASK',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 10,
    content: {
      quiz: {
        question: 'Đánh giá hiểu biết về quản lý cơn thèm',
      },
    },
    title: 'Kiểm tra tuần 2',
    description: 'Đánh giá hiểu biết về quản lý cơn thèm',
    category: 'QUIZ',
    difficulty: 'INTERMEDIATE',
  },

  // === WEEK 3-4: Consolidation Phase ===
  'RELAPSE_PREVENTION_BASIC': {
    moduleCode: 'RELAPSE_PREVENTION_BASIC',
    moduleType: 'EDU',
    version: '1.5',
    language: 'vi',
    estimatedMinutes: 15,
    content: {
      read: 'https://benhvienthuduc.vn/2025/06/05/tac-hai-cua-thuoc-la-va-hanh-trinh-bao-ve-suc-khoe-cong-dong/',
    },
    title: 'Ngăn ngừa tái nghiện cơ bản',
    description: 'Nhận biết dấu hiệu sớm của tái nghiện',
    category: 'RELAPSE',
    difficulty: 'INTERMEDIATE',
  },

  'PSY_SOCIAL_SITUATIONS': {
    moduleCode: 'PSY_SOCIAL_SITUATIONS',
    moduleType: 'EDU',
    version: '1.2',
    language: 'vi',
    estimatedMinutes: 10,
    content: {
      read: 'https://nhathuoclongchau.com.vn/bai-viet/mach-ban-nhung-cach-cai-thuoc-la-hieu-qua-tai-nha-52388.html',
    },
    title: 'Xử lý tình huống xã hội',
    description: 'Cách từ chối thuốc lá trong tiệc tùng, gặp bạn bè',
    category: 'PSYCHOLOGY',
    difficulty: 'ADVANCED',
  },

  'EXERCISE_YOGA_BASIC': {
    moduleCode: 'EXERCISE_YOGA_BASIC',
    moduleType: 'AUDIO',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 20,
    content: {
      watch: 'https://www.youtube.com/watch?v=dhffXPx1EbM',
    },
    title: 'Yoga cơ bản cho người cai thuốc',
    description: '5 tư thế yoga giúp thư giãn và tăng sức bền',
    category: 'EXERCISE',
    difficulty: 'INTERMEDIATE',
  },

  'HEALTH_NUTRITION_TIPS': {
    moduleCode: 'HEALTH_NUTRITION_TIPS',
    moduleType: 'EDU',
    version: '1.1',
    language: 'vi',
    estimatedMinutes: 12,
    content: {
      read: 'https://trungtamthuoc.com/bai-viet/lam-the-nao-de-cai-thuoc-la',
    },
    title: 'Dinh dưỡng hỗ trợ cai thuốc',
    description: 'Thực phẩm giúp giảm cơn thèm và phục hồi sức khỏe',
    category: 'HEALTH',
    difficulty: 'INTERMEDIATE',
  },

  'MEDITATION_MINDFULNESS': {
    moduleCode: 'MEDITATION_MINDFULNESS',
    moduleType: 'AUDIO',
    version: '2.0',
    language: 'vi',
    estimatedMinutes: 15,
    content: {
      watch: 'https://www.youtube.com/watch?v=nZVJGNrldE0',
    },
    title: 'Thiền chánh niệm',
    description: 'Sống trong hiện tại, không phán xét',
    category: 'MEDITATION',
    difficulty: 'ADVANCED',
  },

  'PSY_REWARD_YOURSELF': {
    moduleCode: 'PSY_REWARD_YOURSELF',
    moduleType: 'EDU',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 8,
    content: {
      read: 'https://dochieunguvan.com/doc-hieu-van-ban-tac-hai-cua-thuoc-la-doi-voi-moi-truong-va-suc-khoe',
    },
    title: 'Thưởng cho bản thân',
    description: 'Cách tự thưởng động viên khi đạt milestone',
    category: 'PSYCHOLOGY',
    difficulty: 'BEGINNER',
  },

  'QUIZ_MONTH1_FINAL': {
    moduleCode: 'QUIZ_MONTH1_FINAL',
    moduleType: 'TASK',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 15,
    content: {
      quiz: {
        question: 'Đánh giá tổng quan kiến thức sau 1 tháng',
      },
    },
    title: 'Kiểm tra tháng 1',
    description: 'Đánh giá tổng quan kiến thức sau 1 tháng',
    category: 'QUIZ',
    difficulty: 'ADVANCED',
  },

  // === MONTH 2: Advanced Techniques ===
  'RELAPSE_EMERGENCY_PLAN': {
    moduleCode: 'RELAPSE_EMERGENCY_PLAN',
    moduleType: 'TASK',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 20,
    content: {
      title: 'Kế hoạch khẩn cấp khi muốn hút lại',
    },
    title: 'Kế hoạch khẩn cấp khi muốn hút lại',
    description: 'Checklist 5 bước khi cơn thèm cực mạnh',
    category: 'RELAPSE',
    difficulty: 'ADVANCED',
  },

  'PSY_COGNITIVE_RESTRUCTURE': {
    moduleCode: 'PSY_COGNITIVE_RESTRUCTURE',
    moduleType: 'EDU',
    version: '1.1',
    language: 'vi',
    estimatedMinutes: 18,
    content: {
      read: 'https://moha.gov.vn/chuyen-doi-so/tin-tuc/Pages/listbnv.aspx?CateID=611&ItemID=55646',
    },
    title: 'Tái cấu trúc tư duy',
    description: 'Thay đổi suy nghĩ sai lầm về thuốc lá',
    category: 'PSYCHOLOGY',
    difficulty: 'ADVANCED',
  },

  'EXERCISE_STRENGTH_TRAINING': {
    moduleCode: 'EXERCISE_STRENGTH_TRAINING',
    moduleType: 'AUDIO',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 25,
    content: {
      watch: 'https://www.youtube.com/watch?v=bvhyroZwi5E',
    },
    title: 'Tập luyện sức bền',
    description: 'Bài tập tăng cơ bắp và sức bền không cần dụng cụ',
    category: 'EXERCISE',
    difficulty: 'ADVANCED',
  },

  'HEALTH_SLEEP_HYGIENE': {
    moduleCode: 'HEALTH_SLEEP_HYGIENE',
    moduleType: 'EDU',
    version: '1.2',
    language: 'vi',
    estimatedMinutes: 10,
    content: {
      read: 'https://www.msdmanuals.com/vi/professional/đối-tượng-đặc-biệt/sử-dụng-thuốc-lá/cai-thuốc-lá',
    },
    title: 'Vệ sinh giấc ngủ',
    description: 'Cải thiện chất lượng giấc ngủ sau khi cai thuốc',
    category: 'HEALTH',
    difficulty: 'INTERMEDIATE',
  },

  'MEDITATION_LOVING_KINDNESS': {
    moduleCode: 'MEDITATION_LOVING_KINDNESS',
    moduleType: 'AUDIO',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 12,
    content: {
      watch: 'https://www.youtube.com/watch?v=IqnMtqLCk0Q',
    },
    title: 'Thiền từ bi',
    description: 'Tập lòng từ bi với bản thân và người khác',
    category: 'MEDITATION',
    difficulty: 'ADVANCED',
  },

  // === MONTH 3: Maintenance & Long-term Success ===
  'RELAPSE_LONGTERM_STRATEGY': {
    moduleCode: 'RELAPSE_LONGTERM_STRATEGY',
    moduleType: 'EDU',
    version: '2.0',
    language: 'vi',
    estimatedMinutes: 20,
    content: {
      read: 'https://www.cdc.gov/tobacco/about/index.html',
    },
    title: 'Chiến lược dài hạn ngăn tái nghiện',
    description: 'Xây dựng lối sống không thuốc lá bền vững',
    category: 'RELAPSE',
    difficulty: 'ADVANCED',
  },

  'PSY_IDENTITY_REBUILD': {
    moduleCode: 'PSY_IDENTITY_REBUILD',
    moduleType: 'EDU',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 15,
    content: {
      read: 'https://vnexpress.net/luu-y-khi-cai-thuoc-la-4931745.html',
    },
    title: 'Xây dựng lại bản sắc',
    description: 'Từ "người hút thuốc" thành "người không hút thuốc"',
    category: 'PSYCHOLOGY',
    difficulty: 'ADVANCED',
  },

  'HEALTH_ANNUAL_CHECKUP': {
    moduleCode: 'HEALTH_ANNUAL_CHECKUP',
    moduleType: 'EDU',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 10,
    content: {
      read: 'https://hellodoctors.vn/nghien-thuoc-la/cai-nghien-thuoc-la-thanh-cong-giup-cai-thien-suc-khoe-nhu-the-nao.html',
    },
    title: 'Khám sức khỏe định kỳ',
    description: 'Các xét nghiệm nên làm sau khi cai thuốc',
    category: 'HEALTH',
    difficulty: 'INTERMEDIATE',
  },

  'PSY_HELPING_OTHERS': {
    moduleCode: 'PSY_HELPING_OTHERS',
    moduleType: 'EDU',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 12,
    content: {
      read: 'https://baovanhoa.vn/doi-song/tieng-noi-cua-y-bac-si-co-suc-nang-trong-viec-cai-thuoc-la-136168.html',
    },
    title: 'Giúp đỡ người khác cai thuốc',
    description: 'Chia sẻ kinh nghiệm và hỗ trợ cộng đồng',
    category: 'PSYCHOLOGY',
    difficulty: 'ADVANCED',
  },

  'QUIZ_GRADUATION': {
    moduleCode: 'QUIZ_GRADUATION',
    moduleType: 'TASK',
    version: '1.0',
    language: 'vi',
    estimatedMinutes: 20,
    content: {
      quiz: {
        question: 'Đánh giá cuối khóa - Bạn đã sẵn sàng sống không thuốc lá',
      },
    },
    title: 'Kiểm tra tốt nghiệp',
    description: 'Đánh giá cuối khóa - Bạn đã sẵn sàng sống không thuốc lá',
    category: 'QUIZ',
    difficulty: 'ADVANCED',
  },
};

/**
 * Helper function to get module by code
 * @param {string} moduleCode
 * @returns {Object|null} Module object or null
 */
export function getModuleByCode(moduleCode) {
  const module = MODULE_CATALOG[moduleCode];
  if (!module) return null;
  
  // Return with backward compatibility fields
  return {
    ...module,
    code: module.moduleCode,
    type: module.moduleType === 'EDU' ? 'READ' : 
          module.moduleType === 'AUDIO' ? 'WATCH' : 
          module.moduleType === 'TASK' ? (module.category === 'QUIZ' ? 'QUIZ' : 'JOURNAL') : 'READ',
  };
}

/**
 * Helper function to get modules by category
 * @param {string} category - Category from MODULE_CATEGORIES
 * @returns {Array} Array of modules
 */
export function getModulesByCategory(category) {
  return Object.values(MODULE_CATALOG).filter(
    (module) => module.category === category
  );
}

/**
 * Helper function to get modules by difficulty
 * @param {string} difficulty - BEGINNER, INTERMEDIATE, ADVANCED
 * @returns {Array} Array of modules
 */
export function getModulesByDifficulty(difficulty) {
  return Object.values(MODULE_CATALOG).filter(
    (module) => module.difficulty === difficulty
  );
}

/**
 * Example: Map module codes to daily program steps
 * This shows how module codes would be assigned to each day of a 30-day program
 */
export const PROGRAM_30_DAY_MODULES = {
  // Week 1: Preparation
  1: 'EDU_HEALTH_IMPACTS',
  2: 'EDU_BENEFITS_QUITTING',
  3: 'PSY_MOTIVATION_BUILD',
  4: 'EDU_NRT_GUIDE',
  5: 'TRIGGER_IDENTIFICATION',
  6: 'MEDITATION_BASIC_BREATHING',
  7: 'JOURNAL_DAY1',

  // Week 2: Active Quit
  8: 'PSY_CRAVING_MANAGEMENT',
  9: 'EXERCISE_CARDIO_LIGHT',
  10: 'HEALTH_HYDRATION',
  11: 'TRIGGER_AVOID_STRATEGY',
  12: 'MEDITATION_BODY_SCAN',
  13: 'PSY_STRESS_ALTERNATIVES',
  14: 'QUIZ_WEEK2_CHECKIN',

  // Week 3-4: Consolidation
  15: 'RELAPSE_PREVENTION_BASIC',
  16: 'PSY_SOCIAL_SITUATIONS',
  17: 'EXERCISE_YOGA_BASIC',
  18: 'HEALTH_NUTRITION_TIPS',
  19: 'MEDITATION_MINDFULNESS',
  20: 'PSY_REWARD_YOURSELF',
  21: 'RELAPSE_EMERGENCY_PLAN',
  22: 'PSY_COGNITIVE_RESTRUCTURE',
  23: 'EXERCISE_STRENGTH_TRAINING',
  24: 'HEALTH_SLEEP_HYGIENE',
  25: 'MEDITATION_LOVING_KINDNESS',
  26: 'RELAPSE_LONGTERM_STRATEGY',
  27: 'PSY_IDENTITY_REBUILD',
  28: 'HEALTH_ANNUAL_CHECKUP',
  29: 'PSY_HELPING_OTHERS',
  30: 'QUIZ_MONTH1_FINAL',
};

/**
 * Mock API response enricher
 * Use this to add moduleCode and moduleVersion to API responses during development
 *
 * @param {Array} steps - Array of step assignments from API
 * @returns {Array} Enriched steps with moduleCode and moduleVersion
 *
 * @example
 * const steps = await api.get('/programs/123/steps/today');
 * const enrichedSteps = enrichStepsWithModules(steps);
 */
export function enrichStepsWithModules(steps) {
  if (!Array.isArray(steps)) return steps;

  return steps.map((step) => {
    // Try to get module from catalog based on step number
    const moduleCode = PROGRAM_30_DAY_MODULES[step.stepNo];
    const module = moduleCode ? MODULE_CATALOG[moduleCode] : null;

    return {
      ...step,
      moduleCode: module?.moduleCode || null,
      moduleVersion: module?.version || null,
      moduleType: module?.moduleType || null,
      content: module?.content || null,
      // Optionally add more module metadata
      _moduleMetadata: module ? {
        category: module.category,
        estimatedMinutes: module.estimatedMinutes,
        difficulty: module.difficulty,
        language: module.language,
      } : null,
    };
  });
}

/**
 * Example usage in API service:
 *
 * // In dailyTaskService.getTodayTasks()
 * async getTodayTasks(programId) {
 *   const response = await api.get(`/programs/${programId}/steps/today`);
 *
 *   // If backend doesn't return moduleCode, enrich it with mock data
 *   if (response[0]?.moduleCode === null) {
 *     return enrichStepsWithModules(response);
 *   }
 *
 *   return response;
 * }
 */

export default MODULE_CATALOG;
