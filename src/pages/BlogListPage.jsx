/* eslint-disable no-unused-vars */
// src/pages/BlogListPage.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/layout/Header.jsx";
import Footer from "../components/layout/Footer.jsx";
import BlogCard from "../components/blogs/BlogCard.jsx";
import BlogPagination from "../components/blogs/BlogPagination.jsx";
import { useAuth } from "../contexts/AuthContext.tsx";
import blogService from "../service/blog.service.js";

const BlogListPage = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBlogs();
  }, [page]);

  const loadBlogs = async () => {
    setLoading(true);
    try {
      const data = await blogService.getPaginated(page, 9); // 3x3 grid
      setBlogs(data.content || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error("Failed to load blogs:", error);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-neutral-50">
      <Header solidOnLoad={true} />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-neutral-900 mb-4">
              Blog Cộng Đồng
            </h1>
            <p className="text-neutral-600 mb-6">
              Chia sẻ câu chuyện và kinh nghiệm của bạn
            </p>
            {isAuthenticated && (
              <button
                onClick={() => navigate("/blogs/create")}
                className="px-6 py-3 bg-forest-600 text-white rounded-lg hover:bg-forest-700 transition font-medium"
              >
                + Tạo Blog Mới
              </button>
            )}
          </div>

          {/* Blog Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl overflow-hidden shadow-md animate-pulse"
                >
                  <div className="h-52 bg-neutral-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-6 bg-neutral-200 rounded" />
                    <div className="h-4 bg-neutral-200 rounded" />
                    <div className="h-4 bg-neutral-200 rounded w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : blogs.length === 0 ? (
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
              {blogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          )}

          {/* Pagination */}
          <BlogPagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogListPage;
