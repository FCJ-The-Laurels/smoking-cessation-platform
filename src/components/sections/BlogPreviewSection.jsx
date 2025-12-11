import React, { useEffect, useState } from 'react';
import { blogService } from '../../service/blog.service';
import BlogCard from '../blogs/BlogCard';

/**
 * Hiển thị blog mới nhất dạng cuộn ngang, 4 thẻ hiển thị cùng lúc.
 */
const BlogPreviewSection = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        // Lấy trang đầu, 8 bài để cuộn ngang mượt hơn
        const data = await blogService.getPaginated(0, 8);
        // API có thể trả {content, items, data}; thử các field phổ biến
        const list =
          data?.content ||
          data?.items ||
          data?.data ||
          (Array.isArray(data) ? data : []);
        setBlogs(list || []);
      } catch (err) {
        console.error('Error loading blogs:', err);
        setError(err?.message || 'Không tải được blog');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <section className="bg-neutral-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm uppercase tracking-wide text-forest-600 font-semibold">
              Blog
            </p>
            <h2 className="text-2xl font-bold text-neutral-900">
              Câu chuyện & kiến thức mới nhất
            </h2>
          </div>
        </div>

        {loading && (
          <div className="text-neutral-500 text-sm">Đang tải blog...</div>
        )}
        {error && !loading && (
          <div className="text-red-600 text-sm">Lỗi: {error}</div>
        )}

        {!loading && !error && blogs.length === 0 && (
          <div className="text-neutral-500 text-sm">
            Chưa có bài blog nào.
          </div>
        )}

        {!loading && !error && blogs.length > 0 && (
          <div className="overflow-x-auto pb-3">
            <div className="grid grid-flow-col auto-cols-[minmax(260px,1fr)] gap-4 min-w-full">
              {blogs.slice(0, 8).map((blog) => (
                <div key={blog.id} className="w-full max-w-sm">
                  <BlogCard blog={blog} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogPreviewSection;


