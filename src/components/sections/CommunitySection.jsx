/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Container } from "../ui/index.jsx";
import communityImg from "../../assets/community.png";
import { blogService } from "../../service/blog.service.js";
import { useAuth } from "../../contexts/AuthContext.tsx";
import { ProtectedPremiumFeature } from "../common/ProtectedFeature.jsx";

const CommunitySection = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(0); // page hiện tại
  const [size] = useState(9); // số blog mỗi page (3x3 grid)
  const [totalPages, setTotalPages] = useState(1);

  /* ------------------- LOAD BLOGS ------------------- */
  const loadBlogs = async () => {
    try {
      const data = await blogService.getPaginated(page, size);
      setBlogs(data.content || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error("❌ Lỗi load blog:", err);
      setBlogs([]);
      setTotalPages(1);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, [page]);

  /* ------------------- DELETE HANDLER ------------------- */
  const handleDelete = async (id, authorId) => {
    // Check permissions
    const isAuthor = user?.sub === authorId;
    const isAdmin = user?.role === "admin";

    if (!isAuthor && !isAdmin) {
      alert("Bạn không có quyền xóa blog này");
      return;
    }

    if (!window.confirm("Xóa bài viết này?")) return;
    try {
      await blogService.deleteBlog(id);
      loadBlogs();
    } catch (error) {
      console.error("Failed to delete blog:", error);
      alert("Xóa blog thất bại");
    }
  };

  /* ------------------- PAGINATION UI ------------------- */
  const renderPagination = () => {
    if (totalPages <= 1) return null;

    return (
      <div className="flex items-center justify-center mt-10 gap-2">
        
        {/* PREVIOUS */}
        <button
          disabled={page === 0}
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          className={`px-3 py-1 rounded-lg border ${
            page === 0
              ? "bg-neutral-200 text-neutral-400"
              : "bg-white text-neutral-700 hover:bg-neutral-100"
          }`}
        >
          ←
        </button>

        {/* PAGE NUMBERS */}
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            className={`px-3 py-1 rounded-lg border text-sm ${
              page === i
                ? "bg-forest-600 text-white border-forest-600"
                : "bg-white text-neutral-700 hover:bg-neutral-100"
            }`}
          >
            {i + 1}
          </button>
        ))}

        {/* NEXT */}
        <button
          disabled={page === totalPages - 1}
          onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
          className={`px-3 py-1 rounded-lg border ${
            page === totalPages - 1
              ? "bg-neutral-200 text-neutral-400"
              : "bg-white text-neutral-700 hover:bg-neutral-100"
          }`}
        >
          →
        </button>
      </div>
    );
  };

  /* ------------------- UI ------------------- */
  return (
    <>
      {/* HERO */}
      <section className="relative h-[24vh] flex items-center justify-center mt-16">
        <img
          src={communityImg}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/10" />

        <Container className="relative z-10 text-center text-white">
          <motion.h1
            className="text-3xl md:text-4xl font-bold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Cộng Đồng LeafLungs
          </motion.h1>

          {isAuthenticated && (
            <ProtectedPremiumFeature
              variant="alert"
              fallbackMessage="Tính năng tạo blog và tham gia diễn đàn chỉ dành cho thành viên Premium."
            >
              <motion.button
                className="mt-4 px-5 py-2 bg-forest-600 hover:bg-forest-700 text-white rounded-xl shadow-lg text-sm"
                onClick={() => navigate("/blogs/create")}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                + Tạo Blog Mới
              </motion.button>
            </ProtectedPremiumFeature>
          )}
        </Container>
      </section>

      {/* BLOG LIST */}
      <section className="py-12 bg-neutral-50">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-semibold text-neutral-800">
              Tất cả Blog
            </h2>
            <p className="text-neutral-600 text-sm">
              {blogs.length > 0 && `Trang ${page + 1} / ${totalPages}`}
            </p>
          </div>

          {blogs.length === 0 ? (
            <div className="text-center py-16">
              <svg
                className="w-24 h-24 mx-auto text-neutral-300 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="text-xl font-medium text-neutral-600 mb-2">
                Chưa có blog nào
              </h3>
              <p className="text-neutral-500">
                {isAuthenticated
                  ? "Hãy là người đầu tiên tạo blog!"
                  : "Đăng nhập để tạo blog đầu tiên"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {blogs.map((post) => {
                const isAuthor = user?.sub === post.author;
                const isAdmin = user?.role === "admin";
                const canEdit = isAuthor;
                const canDelete = isAuthor || isAdmin;

                // Strip HTML for excerpt
                const stripHtml = (html) => {
                  const tmp = document.createElement("DIV");
                  tmp.innerHTML = html || "";
                  return tmp.textContent || tmp.innerText || "";
                };
                const excerpt = stripHtml(post.content).substring(0, 150);
                const displayExcerpt = excerpt.length >= 150 ? excerpt + "..." : excerpt;

                // Handle both BlogDTO and BlogDisplay field names
                const imageUrl = post.imageUrl || post.imageURL;

                return (
                  <div
                    key={post.id}
                    className="bg-white border rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden"
                  >
                    <Link to={`/blogs/${post.id}`}>
                      {imageUrl && (
                        <div className="h-52 w-full overflow-hidden">
                          <img
                            src={imageUrl}
                            alt={post.title}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                    </Link>

                    <div className="p-5">
                      <Link to={`/blogs/${post.id}`}>
                        <h3 className="font-bold text-lg text-neutral-900 mb-2 line-clamp-2 hover:text-forest-600 transition">
                          {post.title}
                        </h3>
                      </Link>

                      <p className="text-neutral-600 text-sm mb-4 line-clamp-3">
                        {displayExcerpt}
                      </p>

                      {/* Metadata - authorName from BlogDisplay */}
                      {post.authorName && (
                        <div className="flex items-center gap-2 text-xs text-neutral-500 mb-4">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          <span>{post.authorName}</span>
                        </div>
                      )}

                      {isAuthenticated && (canEdit || canDelete) ? (
                        <div className="flex gap-2">
                          <Link to={`/blogs/${post.id}`} className="flex-1">
                            <button className="w-full px-3 py-2 bg-neutral-100 text-neutral-700 rounded-lg hover:bg-neutral-200 transition text-sm">
                              Xem chi tiết
                            </button>
                          </Link>
                          {canEdit && (
                            <button
                              onClick={() => navigate(`/blogs/${post.id}/edit`)}
                              className="px-3 py-2 text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition text-sm"
                              title="Sửa"
                            >
                              ✏
                            </button>
                          )}
                          {canDelete && (
                            <button
                              onClick={() => handleDelete(post.id, post.author)}
                              className="px-3 py-2 text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition text-sm"
                              title="Xóa"
                            >
                              🗑
                            </button>
                          )}
                        </div>
                      ) : (
                        <Link to={`/blogs/${post.id}`}>
                          <button className="w-full px-4 py-2 bg-neutral-100 text-neutral-700 rounded-lg hover:bg-forest-50 hover:text-forest-700 transition font-medium text-sm">
                            Đọc thêm →
                          </button>
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* PAGINATION */}
          {renderPagination()}
        </Container>
      </section>
    </>
  );
};

export default CommunitySection;
