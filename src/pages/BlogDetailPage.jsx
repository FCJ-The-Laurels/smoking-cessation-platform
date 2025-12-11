// src/pages/BlogDetailPage.jsx
import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import Header from "../components/layout/Header.jsx";
import Footer from "../components/layout/Footer.jsx";
import BlogHeader from "../components/blogs/BlogHeader.jsx";
import BlogContent from "../components/blogs/BlogContent.jsx";
import { useAuth } from "../contexts/AuthContext.tsx";
import blogService from "../service/blog.service.js";

const BlogDetailPage = () => {
  const { user, isAuthenticated } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadBlog();
  }, [id]);

  const loadBlog = async () => {
    setLoading(true);
    setError("");
    try {
      // Use getBlogDisplay to get blog with author information
      const blogData = await blogService.getBlogDisplay(id);
      setBlog(blogData);
    } catch (error) {
      console.error("Failed to load blog:", error);
      setError(error.message || "Không thể tải blog");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Bạn có chắc muốn xóa blog này?")) return;

    setDeleting(true);
    try {
      await blogService.deleteBlog(id);
      alert("Xóa blog thành công");
      navigate("/blogs");
    } catch (error) {
      console.error("Failed to delete blog:", error);
      alert("Xóa blog thất bại");
      setDeleting(false);
    }
  };

  // Permission checks
  const isAuthor = user?.sub === blog?.author;
  const isAdmin = user?.role === "admin";
  const canEdit = isAuthor;
  const canDelete = isAuthor || isAdmin;

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Header solidOnLoad={true} />
        <main className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto animate-pulse">
              <div className="h-8 bg-neutral-200 rounded w-1/4 mb-8" />
              <div className="h-12 bg-neutral-200 rounded mb-4" />
              <div className="h-6 bg-neutral-200 rounded w-1/3 mb-8" />
              <div className="h-96 bg-neutral-200 rounded mb-8" />
              <div className="space-y-4">
                <div className="h-4 bg-neutral-200 rounded" />
                <div className="h-4 bg-neutral-200 rounded" />
                <div className="h-4 bg-neutral-200 rounded w-3/4" />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Header solidOnLoad={true} />
        <main className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                Blog không tồn tại
              </h2>
              <Link
                to="/blogs"
                className="text-forest-600 hover:underline font-medium"
              >
                ← Quay lại danh sách blog
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <Header solidOnLoad={true} />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 text-forest-600 hover:text-forest-700 mb-6 font-medium"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Quay lại
            </Link>

            {/* Error Message */}
            {error && (
              <div className="mb-6 bg-red-50 text-red-700 px-4 py-3 rounded-lg border border-red-200">
                {error}
              </div>
            )}

            {/* Blog Header */}
            <BlogHeader blog={blog} />

            {/* Blog Cover Image */}
            {blog.imageURL && (
              <div className="mb-8">
                <img
                  src={blog.imageURL}
                  alt={blog.title}
                  className="w-full max-h-96 object-cover rounded-2xl shadow-lg"
                />
              </div>
            )}

            {/* Blog Content */}
            <BlogContent content={blog.content} />

            {/* Action Buttons */}
            {isAuthenticated && (canEdit || canDelete) && (
              <div className="flex gap-3 mt-8 pt-8 border-t border-neutral-300">
                {canEdit && (
                  <Link to={`/blogs/${id}/edit`}>
                    <button className="inline-flex items-center gap-2 px-5 py-2 bg-forest-600 text-white rounded-lg hover:bg-forest-700 transition font-medium">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                      Chỉnh sửa
                    </button>
                  </Link>
                )}
                {canDelete && (
                  <button
                    onClick={handleDelete}
                    disabled={deleting}
                    className="inline-flex items-center gap-2 px-5 py-2 bg-white text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                    {deleting ? "Đang xóa..." : "Xóa"}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetailPage;
