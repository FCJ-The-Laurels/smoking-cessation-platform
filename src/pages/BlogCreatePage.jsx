// src/pages/BlogCreatePage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/layout/Header.jsx";
import Footer from "../components/layout/Footer.jsx";
import TiptapEditor from "../components/blogs/TiptapEditor.jsx";
import { useAuth } from "../contexts/AuthContext.tsx";
import blogService from "../service/blog.service.js";
import { uploadFile } from "../service/file-upload.service.js";

const BlogCreatePage = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [uploadProgress, setUploadProgress] = useState("");

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("Vui lòng chọn file hình ảnh (jpg, png, gif, ...)");
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError("Kích thước file không được vượt quá 10MB");
      return;
    }

    setImageFile(file);
    setError("");

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const uploadImage = async () => {
    if (!imageFile) return null;

    setUploadProgress("Đang tải ảnh lên...");

    try {
      const result = await uploadFile(imageFile, {
        allowedTypes: ['image/*'],
        maxSize: 10 * 1024 * 1024, // 10MB
        onProgress: (percent) => {
          setUploadProgress(`Đang tải ảnh lên... ${percent}%`);
        },
      });

      setUploadProgress("");
      return result.publicUrl;
    } catch (err) {
      setUploadProgress("");
      throw new Error(
        "Upload ảnh thất bại: " + (err.message || "Lỗi không xác định")
      );
    }
  };

  const handleSubmit = async () => {
    setError("");

    // Validation
    if (!title.trim()) {
      setError("Tiêu đề không được để trống");
      return;
    }
    if (title.length > 200) {
      setError("Tiêu đề không được vượt quá 200 ký tự");
      return;
    }
    if (!content.trim() || content === "<p></p>") {
      setError("Nội dung không được để trống");
      return;
    }
    if (content.length < 10) {
      setError("Nội dung phải có ít nhất 10 ký tự");
      return;
    }

    setSaving(true);
    try {
      // Upload image first if selected
      let imageUrl = "";
      if (imageFile) {
        imageUrl = await uploadImage();
      }

      // Create blog and capture the returned blog object
      const newBlog = await blogService.createBlog({
        title: title.trim(),
        content: content,
        imageUrl: imageUrl,
        userId: user?.sub,
      });

      console.log("✅ Created blog response:", newBlog);
      console.log("✅ Blog ID:", newBlog?.id);

      alert("Tạo blog thành công!");
      // Navigate to the newly created blog's detail page
      navigate(`/blogs/${newBlog.id}`);
    } catch (error) {
      console.error("Failed to create blog:", error);
      setError(error.message || "Tạo blog thất bại");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <Header solidOnLoad={true} />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-neutral-900 mb-6">
              Tạo Blog Mới
            </h1>

            {/* Error Message */}
            {error && (
              <div className="mb-6 bg-red-50 text-red-700 px-4 py-3 rounded-lg border border-red-200">
                {error}
              </div>
            )}

            {/* Title Input */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-neutral-900 mb-2">
                Tiêu đề
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={200}
                className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:outline-none text-neutral-900"
                placeholder="Nhập tiêu đề blog (tối đa 200 ký tự)..."
              />
              <p className="text-xs text-neutral-500 mt-1">
                {title.length}/200 ký tự
              </p>
            </div>

            {/* Image Upload */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-neutral-900 mb-2">
                Ảnh bìa (tùy chọn)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full border border-neutral-300 px-3 py-2 rounded-lg text-neutral-900
                           focus:ring-2 focus:ring-forest-400 focus:outline-none file:mr-4 file:py-1 file:px-3
                           file:rounded file:border-0 file:text-sm file:font-semibold
                           file:bg-forest-50 file:text-forest-700 hover:file:bg-forest-100"
              />
              {imagePreview && (
                <div className="mt-3 relative">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-64 object-cover rounded-lg border border-neutral-300"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setImageFile(null);
                      setImagePreview("");
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition"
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
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              )}
              {uploadProgress && (
                <p className="mt-2 text-forest-600 text-sm font-medium">
                  {uploadProgress}
                </p>
              )}
            </div>

            {/* Tiptap Editor */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-neutral-900 mb-2">
                Nội dung
              </label>
              <TiptapEditor content={content} onChange={setContent} />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 justify-end pt-6 border-t border-neutral-300">
              <button
                onClick={() => navigate("/blogs")}
                className="px-6 py-2 bg-neutral-200 text-neutral-700 rounded-lg hover:bg-neutral-300 transition font-medium"
                disabled={saving}
              >
                Hủy
              </button>
              <button
                onClick={handleSubmit}
                disabled={saving}
                className={`px-6 py-2 rounded-lg text-white transition font-medium ${
                  saving
                    ? "bg-forest-400 cursor-not-allowed"
                    : "bg-forest-600 hover:bg-forest-700"
                }`}
              >
                {saving ? "Đang tạo..." : "Tạo bài viết"}
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogCreatePage;
