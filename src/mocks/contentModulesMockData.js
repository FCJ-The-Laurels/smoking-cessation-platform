/**
 * Content Modules Mock Data
 * 
 * Mock data for content_modules table based on SQL format
 * Format: { moduleCode, type, lang, version, payload }
 * 
 * Used when backend API endpoint is not available yet
 */

/**
 * Content Modules Mock Data
 * Format matches SQL: moduleCode, type, lang, version, payload
 */
export const CONTENT_MODULES_MOCK = {
  // ===== DAY 1 =====
  'TASK_D1': {
    moduleCode: 'TASK_D1',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Ngày hôm nay bạn cảm thấy mức độ thèm thuốc như thế nào?' } },
  },
  'AUDIO_D1': {
    moduleCode: 'AUDIO_D1',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=sEvGwOa-tHE&t=7s' },
  },
  'EDU_D1': {
    moduleCode: 'EDU_D1',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://nhathuoclongchau.com.vn/bai-viet/mach-ban-nhung-cach-cai-thuoc-la-hieu-qua-tai-nha-52388.html' },
  },
  'WARM_D1': {
    moduleCode: 'WARM_D1',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { title: 'Bạn đang bắt đầu một hành trình mới — hãy kiên định từng bước!' },
  },

  // ===== DAY 2 =====
  'TASK_D2': {
    moduleCode: 'TASK_D2',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Bạn đã hút bao nhiêu điếu thuốc trong 24 giờ qua?' } },
  },
  'AUDIO_D2': {
    moduleCode: 'AUDIO_D2',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=wCzrukxBdFQ' },
  },
  'EDU_D2': {
    moduleCode: 'EDU_D2',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://trungtamthuoc.com/bai-viet/lam-the-nao-de-cai-thuoc-la' },
  },
  'WARM_D2': {
    moduleCode: 'WARM_D2',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { title: 'Mỗi ngày bạn cố gắng đều là một bước tiến quan trọng!' },
  },

  // ===== DAY 3 =====
  'TASK_D3': {
    moduleCode: 'TASK_D3',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Bạn có cảm thấy căng thẳng hay khó chịu khi giảm thuốc không?' } },
  },
  'AUDIO_D3': {
    moduleCode: 'AUDIO_D3',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=dhffXPx1EbM' },
  },
  'EDU_D3': {
    moduleCode: 'EDU_D3',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://dochieunguvan.com/doc-hieu-van-ban-tac-hai-cua-thuoc-la-doi-voi-moi-truong-va-suc-khoe' },
  },
  'WARM_D3': {
    moduleCode: 'WARM_D3',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { title: 'Cố thêm một chút nữa — bạn đang kiểm soát bản thân rất tốt!' },
  },

  // ===== DAY 4 =====
  'TASK_D4': {
    moduleCode: 'TASK_D4',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Điều gì khiến bạn muốn hút thuốc nhất trong ngày hôm nay?' } },
  },
  'AUDIO_D4': {
    moduleCode: 'AUDIO_D4',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=bvhyroZwi5E' },
  },
  'EDU_D4': {
    moduleCode: 'EDU_D4',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://moha.gov.vn/chuyen-doi-so/tin-tuc/Pages/listbnv.aspx?CateID=611&ItemID=55646' },
  },
  'WARM_D4': {
    moduleCode: 'WARM_D4',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { title: 'Bạn đã đi được một đoạn đường — đừng bỏ cuộc nhé!' },
  },

  // ===== DAY 5 =====
  'TASK_D5': {
    moduleCode: 'TASK_D5',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Bạn đã thử biện pháp nào để giảm thèm thuốc hôm nay?' } },
  },
  'AUDIO_D5': {
    moduleCode: 'AUDIO_D5',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=IqnMtqLCk0Q' },
  },
  'EDU_D5': {
    moduleCode: 'EDU_D5',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://www.msdmanuals.com/vi/professional/đối-tượng-đặc-biệt/sử-dụng-thuốc-lá/cai-thuốc-lá#Các-biện-pháp-can-thiệp_v8545221_vi' },
  },
  'WARM_D5': {
    moduleCode: 'WARM_D5',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { title: 'Hít thở sâu — bạn đang bình tĩnh vượt qua từng cơn thèm thuốc.' },
  },

  // ===== DAY 6 =====
  'TASK_D6': {
    moduleCode: 'TASK_D6',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Bạn cảm thấy điều gì là khó khăn nhất khi cai thuốc trong hôm nay?' } },
  },
  'AUDIO_D6': {
    moduleCode: 'AUDIO_D6',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=1xQa7xz8pyI' },
  },
  'EDU_D6': {
    moduleCode: 'EDU_D6',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://www.cdc.gov/tobacco/about/index.html' },
  },
  'WARM_D6': {
    moduleCode: 'WARM_D6',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { title: 'Bạn đang làm rất tốt — tiếp tục duy trì nhịp này nhé!' },
  },

  // ===== DAY 7 =====
  'TASK_D7': {
    moduleCode: 'TASK_D7',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Bạn có ghi nhận sự thay đổi tích cực nào về sức khỏe chưa?' } },
  },
  'AUDIO_D7': {
    moduleCode: 'AUDIO_D7',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=nZVJGNrldE0' },
  },
  'EDU_D7': {
    moduleCode: 'EDU_D7',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://vnexpress.net/luu-y-khi-cai-thuoc-la-4931745.html' },
  },
  'WARM_D7': {
    moduleCode: 'WARM_D7',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { title: 'Bất kỳ tiến bộ nhỏ nào cũng đáng được ghi nhận — bạn đang tiến bộ!' },
  },

  // ===== DAY 8 =====
  'TASK_D8': {
    moduleCode: 'TASK_D8',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Hôm nay bạn có từng suýt hút thuốc trở lại không? Tại sao?' } },
  },
  'AUDIO_D8': {
    moduleCode: 'AUDIO_D8',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=Z5LKqkhcbsU' },
  },
  'EDU_D8': {
    moduleCode: 'EDU_D8',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://hellodoctors.vn/nghien-thuoc-la/cai-nghien-thuoc-la-thanh-cong-giup-cai-thien-suc-khoe-nhu-the-nao.html' },
  },
  'WARM_D8': {
    moduleCode: 'WARM_D8',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { title: 'Sai một chút không sao — quan trọng là bạn tiếp tục đứng dậy!' },
  },

  // ===== DAY 9 =====
  'TASK_D9': {
    moduleCode: 'TASK_D9',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Bạn có đang dùng cách nào để giảm căng thẳng thay cho hút thuốc?' } },
  },
  'AUDIO_D9': {
    moduleCode: 'AUDIO_D9',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=ArC_YlBGmsg' },
  },
  'EDU_D9': {
    moduleCode: 'EDU_D9',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://baovanhoa.vn/doi-song/tieng-noi-cua-y-bac-si-co-suc-nang-trong-viec-cai-thuoc-la-136168.html' },
  },
  'WARM_D9': {
    moduleCode: 'WARM_D9',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { title: 'Nhắc nhở nhẹ: bạn mạnh hơn cơn thèm thuốc nhiều!' },
  },

  // ===== DAY 10 =====
  'TASK_D10': {
    moduleCode: 'TASK_D10',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Điều gì khiến bạn tự hào nhất trong 10 ngày vừa qua?' } },
  },
  'AUDIO_D10': {
    moduleCode: 'AUDIO_D10',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=tgtBfNWyp-I' },
  },
  'EDU_D10': {
    moduleCode: 'EDU_D10',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://benhvienthuduc.vn/2025/06/05/tac-hai-cua-thuoc-la-va-hanh-trinh-bao-ve-suc-khoe-cong-dong/' },
  },
  'WARM_D10': {
    moduleCode: 'WARM_D10',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { title: '10 ngày là một thành tựu lớn — hãy tiếp tục tiến về phía trước!' },
  },

  // ===== DAY 11-20 (sample) =====
  'TASK_D11': {
    moduleCode: 'TASK_D11',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Ngày hôm nay bạn có gặp tình huống khiến bạn muốn hút thuốc không? Bạn đã xử lý ra sao?' } },
  },
  'AUDIO_D11': {
    moduleCode: 'AUDIO_D11',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=ReiBW6kWaxc' },
  },
  'EDU_D11': {
    moduleCode: 'EDU_D11',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://nhathuoclongchau.com.vn/bai-viet/mach-ban-nhung-cach-cai-thuoc-la-hieu-qua-tai-nha-52388.html' },
  },
  'WARM_D11': {
    moduleCode: 'WARM_D11',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { title: 'Một ngày mới, một cơ hội mới để chiến thắng chính mình!' },
  },

  // ===== DAY 31-60 (normalized format) =====
  'TASK_D31': {
    moduleCode: 'TASK_D31',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Hôm nay bạn cảm thấy mức độ thoải mái khi không hút thuốc là bao nhiêu? Điều gì khiến bạn tự tin hơn hôm nay?' } },
  },
  'AUDIO_D31': {
    moduleCode: 'AUDIO_D31',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=NyzNaEPnKkk' },
  },
  'EDU_D31': {
    moduleCode: 'EDU_D31',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://nhathuoclongchau.com.vn/bai-viet/mach-ban-nhung-cach-cai-thuoc-la-hieu-qua-tai-nha-52388.html' },
  },
  'WARM_D31': {
    moduleCode: 'WARM_D31',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { message: 'Mỗi ngày bạn vượt qua thuốc lá, cơ thể bạn lại hồi phục thêm một chút. Hãy tự hào về chính mình!' },
  },

  // ===== DAY 51-60 =====
  'TASK_D51': {
    moduleCode: 'TASK_D51',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Hôm nay điều gì khiến bạn cảm thấy tự tin nhất trong hành trình không hút thuốc?' } },
  },
  'AUDIO_D51': {
    moduleCode: 'AUDIO_D51',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=sEvGwOa-tHE&t=7s' },
  },
  'EDU_D51': {
    moduleCode: 'EDU_D51',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://nhathuoclongchau.com.vn/bai-viet/mach-ban-nhung-cach-cai-thuoc-la-hieu-qua-tai-nha-52388.html' },
  },
  'WARM_D51': {
    moduleCode: 'WARM_D51',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { message: 'Bạn đã thay đổi rất nhiều từ ngày đầu tiên — hãy tự hào về chính mình!' },
  },

  'TASK_D60': {
    moduleCode: 'TASK_D60',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Bạn tổng kết thành quả lớn nhất trong 60 ngày không hút thuốc là gì?' } },
  },
  'AUDIO_D60': {
    moduleCode: 'AUDIO_D60',
    type: 'AUDIO',
    lang: 'vi',
    version: 1,
    payload: { watch: 'https://www.youtube.com/watch?v=qJwnf8kA-Cg' },
  },
  'EDU_D60': {
    moduleCode: 'EDU_D60',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://benhvienthuduc.vn/2025/06/05/tac-hai-cua-thuoc-la-va-hanh-trinh-bao-ve-suc-khoe-cong-dong/' },
  },
  'WARM_D60': {
    moduleCode: 'WARM_D60',
    type: 'WARM',
    lang: 'vi',
    version: 1,
    payload: { message: '60 ngày là một hành trình phi thường — bạn xứng đáng nhận sự tự hào lớn nhất!' },
  },

  // ===== REAL MODULE CODES FROM BACKEND =====
  'EDU_HEALTH_IMPACTS': {
    moduleCode: 'EDU_HEALTH_IMPACTS',
    type: 'EDU',
    lang: 'vi',
    version: 2,
    payload: { read: 'https://nhathuoclongchau.com.vn/bai-viet/mach-ban-nhung-cach-cai-thuoc-la-hieu-qua-tai-nha-52388.html' },
  },
  'EDU_BENEFITS_QUITTING': {
    moduleCode: 'EDU_BENEFITS_QUITTING',
    type: 'EDU',
    lang: 'vi',
    version: 2,
    payload: { read: 'https://trungtamthuoc.com/bai-viet/lam-the-nao-de-cai-thuoc-la' },
  },
  'PSY_MOTIVATION_BUILD': {
    moduleCode: 'PSY_MOTIVATION_BUILD',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://dochieunguvan.com/doc-hieu-van-ban-tac-hai-cua-thuoc-la-doi-voi-moi-truong-va-suc-khoe' },
  },
  'EDU_NRT_GUIDE': {
    moduleCode: 'EDU_NRT_GUIDE',
    type: 'EDU',
    lang: 'vi',
    version: 3,
    payload: { read: 'https://www.msdmanuals.com/vi/professional/đối-tượng-đặc-biệt/sử-dụng-thuốc-lá/cai-thuốc-lá' },
  },
  'TASK_URGELOG_4D': {
    moduleCode: 'TASK_URGELOG_4D',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Ghi lại cơn thèm thuốc và áp dụng kỹ thuật 4D: Delay (Trì hoãn), Deep breath (Thở sâu), Drink water (Uống nước), Do something (Làm việc khác)' } },
  },
  'TASK_CBT_REAL_CASE': {
    moduleCode: 'TASK_CBT_REAL_CASE',
    type: 'EDU',
    lang: 'vi',
    version: 1,
    payload: { read: 'https://vnexpress.net/luu-y-khi-cai-thuoc-la-4931745.html' },
  },
  'TASK_JOURNAL_MANTRA': {
    moduleCode: 'TASK_JOURNAL_MANTRA',
    type: 'TASK',
    lang: 'vi',
    version: 1,
    payload: { quiz: { question: 'Tạo câu thần chú (mantra) riêng để tự động viên và duy trì động lực cai thuốc' } },
  },
};

/**
 * Get content module by code (mock API)
 * 
 * @param {string} code - Module code (e.g., "TASK_D1", "AUDIO_D1")
 * @returns {Object|null} Content module object or null
 * 
 * Response format matches backend API:
 * {
 *   id: "uuid",
 *   moduleCode: "TASK_D1",
 *   type: "TASK",
 *   lang: "vi",
 *   version: 1,
 *   payload: { quiz: { question: "..." } },
 *   updatedAt: "2025-12-10T08:00:00Z"
 * }
 */
export function getContentModuleByCode(code) {
  if (!code) return null;
  
  const module = CONTENT_MODULES_MOCK[code.toUpperCase()];
  
  if (!module) {
    console.warn(`[Mock API] Content module not found: ${code}`);
    return null;
  }
  
  // Return in format matching backend API response
  return {
    id: `mock-${code.toLowerCase()}`,
    moduleCode: module.moduleCode,
    type: module.type,
    lang: module.lang,
    version: module.version,
    payload: module.payload,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Mock API function to simulate delay
 */
function mockDelay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Mock API service for content modules
 * Simulates GET /api/modules/by-code/{code}
 * 
 * @param {string} code - Module code
 * @returns {Promise<Object>} Content module response
 */
export async function mockGetContentModule(code) {
  await mockDelay(200); // Simulate network delay
  
  const module = getContentModuleByCode(code);
  
  if (!module) {
    throw new Error(`Content module not found: ${code}`);
  }
  
  return module;
}

export default CONTENT_MODULES_MOCK;

