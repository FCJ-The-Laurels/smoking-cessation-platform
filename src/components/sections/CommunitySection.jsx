import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Container, Card, Button } from '../ui/index.jsx';
import communityImg from '../../assets/community.png';
import { FiArrowDown } from 'react-icons/fi';

// Full-bleed community section anchored at #testimonials
const CommunitySection = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeTag, setActiveTag] = useState('Tất cả');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 6;

  // Source data for blogs (mock)
  const allPosts = [
    { tag: 'Kiến thức', title: 'Nicotine tác động thế nào lên não? Vì sao khó bỏ thuốc', excerpt: 'Giải thích cơ chế phụ thuộc nicotine và vì sao xuất hiện cơn thèm thuốc.', date: '08/03/2025', image: '/src/assets/login-modal.png' },
    { tag: 'Mẹo cai thuốc', title: 'Kế hoạch 7 ngày khởi động bỏ thuốc hiệu quả', excerpt: 'Lộ trình từng ngày với nhiệm vụ nhỏ, giúp bạn bắt đầu hành trình dứt điểm thuốc lá.', date: '03/03/2025', image: '/src/assets/community.png' },
    { tag: 'Hỗ trợ tâm lý', title: 'Đối mặt cơn thèm thuốc trong 5 phút', excerpt: 'Các kỹ thuật hít thở, thay thế hành vi và tự nói chuyện tích cực khi thèm thuốc.', date: '01/03/2025', image: '/src/assets/nosmoking.png' },
    { tag: 'Sức khỏe', title: 'Cơ thể thay đổi ra sao sau 24h – 1 tuần – 1 tháng bỏ thuốc', excerpt: 'Dòng thời gian lợi ích sức khỏe giúp bạn có thêm động lực duy trì.', date: '23/02/2025', image: '/src/assets/login-modal.png' },
    { tag: 'Câu chuyện thực tế', title: 'Từ 1 bao/ngày xuống 0 – Hành trình của Minh trong 90 ngày', excerpt: 'Chia sẻ trải nghiệm, điểm khủng hoảng và những mẹo nhỏ đã giúp Minh thành công.', date: '21/02/2025', image: '/src/assets/nosmoking.png' },
    { tag: 'Mẹo cai thuốc', title: 'Ăn uống và tập luyện để giảm tăng cân khi bỏ thuốc', excerpt: 'Gợi ý thực đơn, bài tập nhẹ và cách kiểm soát cảm giác đói miệng.', date: '20/02/2025', image: '/src/assets/login-modal.png' },
    { tag: 'Mẹo cai thuốc', title: 'Ăn uống và tập luyện để giảm tăng cân khi bỏ thuốc', excerpt: 'Gợi ý thực đơn, bài tập nhẹ và cách kiểm soát cảm giác đói miệng.', date: '20/02/2025', image: '/src/assets/login-modal.png' },
  ];
  useEffect(() => {
    setPage(1);
  }, [activeTag, query]);

  // Derived data for current filters
  const filteredPosts = allPosts
    .filter(p => activeTag === 'Tất cả' || p.tag === activeTag)
    .filter(p => !query || (p.title + ' ' + p.excerpt).toLowerCase().includes(query.toLowerCase()));
  const totalPages = Math.ceil(filteredPosts.length / pageSize) || 1;
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const pagedPosts = filteredPosts.slice(startIndex, startIndex + pageSize);
  // Animation variants similar to HomePage
  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  const containerStagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const itemPop = {
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <>
      {/* SECTION 1: HERO (full-bleed gradient) */}
      <section id="testimonials" className="relative min-h-screen overflow-hidden flex items-center">
        {/* Background image with gentle wave-like motion (similar vibe to HomePage video) */}
        <motion.img
          src={communityImg}
          alt="Community"
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
          initial={{ scale: 1.03, y: 0 }}
          animate={{ scale: [1.03, 1.06, 1.03], y: [0, -14, 0] }}
          transition={{ duration: 22, ease: 'easeInOut', repeat: Infinity }}
        />
        {/* Wash overlays for readability */
        }
        <div className="absolute inset-0 bg-gradient-to-b from-white/65 via-white/45 to-white/20" />
        <div className="absolute inset-0 opacity-15" style={{
          background:
            'radial-gradient(circle at 22% 35%, rgba(79,133,85,0.35), transparent 60%), radial-gradient(circle at 78% 55%, rgba(235,195,137,0.35), transparent 65%), radial-gradient(circle at 50% 85%, rgba(178,194,182,0.35), transparent 60%)',
        }} />

        <Container className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
          >
            {/* Main Heading cloned from HomePage style (colors match HomePage) */}
            <motion.h1
              className="font-black mb-6 tracking-tight text-[clamp(2.25rem,4.5vw,4.2rem)] text-balance heading-tight drop-shadow-[0_2px_3px_rgba(0,0,0,0.18)] text-neutral-900"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
            >
              Cộng Đồng {' '}
              <motion.span
                className="bg-gradient-to-r from-forest-600 via-forest-500 to-teal-600 bg-[length:220%_100%] bg-clip-text text-transparent [text-shadow:0_1px_0_rgba(255,255,255,0.3)]"
                animate={prefersReducedMotion ? undefined : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={prefersReducedMotion ? undefined : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                LeafLungs
              </motion.span>
            </motion.h1>

            {/* Subheading (match HomePage tone) */}
            <motion.p
              className="max-w-3xl mx-auto leading-relaxed text-[clamp(1.1rem,1.6vw,1.5rem)] text-neutral-700 subheading-balance"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
            >
              Cùng chia sẻ kinh nghiệm, đặt câu hỏi và nhận sự hỗ trợ từ chuyên gia và những người đã thành công
            </motion.p>
          </motion.div>
        </Container>

        {/* Scroll Indicator copied from HomePage */}
        <motion.button
          type="button"
          aria-label="Cuộn xuống thống kê"
          className="group absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-forest-600 hover:text-forest-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-golden-500/60 rounded-full"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          onClick={() => {
            document.getElementById('community-featured')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
            transition={prefersReducedMotion ? undefined : { duration: 2.2, repeat: Infinity }}
          >
            <FiArrowDown className="w-6 h-6 mx-auto" />
          </motion.span>
          <span className="text-xs mt-2 tracking-wide uppercase font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Scroll
          </span>
        </motion.button>
      </section>

      {/* SECTION 2: FEATURED POSTS (redesigned like illustration 2) */}
      <section id="community-featured" className="relative py-16 overflow-hidden">
        {/* Background colors cloned from HomePage statistics section */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(47,82,51,0.85) 0%, rgba(118,147,130,0.75) 45%, rgba(230,190,138,0.65) 100%)',
          }}
        />
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <motion.div
            className="w-full h-full"
            style={{
              backgroundImage:
                'radial-gradient(circle at 25% 25%, #ffffff 2px, transparent 2px), radial-gradient(circle at 75% 75%, #ffffff 2px, transparent 2px)',
              backgroundSize: '60px 60px',
            }}
            animate={{ backgroundPosition: ['0px 0px', '60px 60px'] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        <Container className="relative z-10">
          {/* Toolbar: Tag Filter + Search */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-2">
              {['Tất cả','Kiến thức','Mẹo cai thuốc','Câu chuyện thực tế','Sức khỏe','Hỗ trợ tâm lý'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                    activeTag === tag
                      ? 'bg-forest-600 text-white border-forest-600'
                      : 'bg-white text-dark border-neutral-200 hover:bg-neutral-100'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div className="w-full md:w-80">
              <input
                type="text"
                placeholder="Nhập nội dung tìm kiếm"
                value={query}
                onChange={(e)=>setQuery(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-forest-300 text-neutral-900 placeholder-neutral-400"
              />
            </div>
          </div>
          {(() => {
            return (
          <motion.div
            key={`${activeTag}|${query}|${currentPage}`}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.25 }}
          >
            {pagedPosts.map((post, idx) => (
              <motion.a
                key={idx}
                variants={itemPop}
                href="#"
                className="group bg-white rounded-2xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-md transition-shadow focus:outline-none focus:ring-2 focus:ring-forest-300"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img 
                    src={post.image} 
                    alt="blog cover" 
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-forest-50 text-forest-700 border border-forest-100">{post.tag}</span>
                    <span className="text-xs text-neutral-500">{post.date}</span>
                  </div>
                  <h3 className="text-base font-semibold text-dark group-hover:text-forest-700 line-clamp-2">{post.title}</h3>
                  <p className="mt-2 text-sm text-neutral-600 line-clamp-2">{post.excerpt}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>
            ); })()}
        {/* Pagination */}
        {(() => {
          return (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                type="button"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className={`px-3 py-1.5 rounded-lg border text-sm ${currentPage === 1 ? 'text-neutral-400 border-neutral-200' : 'text-dark border-neutral-300 hover:bg-neutral-100'}`}
              >
                Trước
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPage(i + 1)}
                  className={`px-3 py-1.5 rounded-lg border text-sm ${currentPage === i + 1 ? 'bg-forest-600 text-white border-forest-600' : 'text-dark border-neutral-300 hover:bg-neutral-100'}`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className={`px-3 py-1.5 rounded-lg border text-sm ${currentPage === totalPages ? 'text-neutral-400 border-neutral-200' : 'text-dark border-neutral-300 hover:bg-neutral-100'}`}
              >
                Sau
              </button>
            </div>
          );
        })()}
        </Container>
      </section>

      {/* SECTION 3: DISCUSSIONS (full-bleed soft, soothing palette) */}
      <section className="relative py-16 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(240,234,220,0.9) 70%, rgba(236,245,242,0.9) 100%)',
          }}
        />
        <Container className="relative z-10">
          <motion.div
            className="flex items-end justify-between mb-4"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <h3 className="text-xl md:text-2xl font-bold text-neutral-900">Thảo luận mới nhất</h3>
            <Button variant="accent" size="sm">Tạo chủ đề</Button>
          </motion.div>
          <motion.div
            className="divide-y divide-neutral-200 rounded-2xl overflow-hidden bg-white/95 border border-neutral-100 shadow-sm"
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {[...Array(5)].map((_, idx) => (
              <motion.div key={idx} variants={itemPop} className="p-5 hover:bg-white transition-colors flex items-center justify-between">
                <div>
                  <p className="font-semibold text-dark">Mẹo kiểm soát cơn thèm trong 5 phút</p>
                  <p className="text-neutral-700 text-sm">Bởi Thành viên · 32 bình luận · 1 giờ trước</p>
                </div>
                <Button variant="ghost" size="sm" className="text-forest-700">Xem</Button>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <p className="text-dark mb-4">Hãy chia sẻ câu chuyện của bạn để truyền cảm hứng cho người khác.</p>
            <Button variant="accent" size="lg">Chia sẻ câu chuyện</Button>
          </motion.div>
        </Container>
      </section>
    </>
  );
};

export default CommunitySection;


