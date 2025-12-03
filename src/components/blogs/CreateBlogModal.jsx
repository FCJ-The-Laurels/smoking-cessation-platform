// src/components/blogs/CreateBlogModal.jsx
import React, { useState } from "react";

const CreateBlogModal = ({ isOpen, onClose, onSubmit }) => {
  if (!isOpen) return null;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateUrl = (url) => {
    if (!url.trim()) return true; // URL optional
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async () => {
    setError("");

    // RULE 1 — required fields
    if (!title.trim()) return setError("Tiêu đề không được để trống.");
    if (!content.trim()) return setError("Nội dung không được để trống.");

    // RULE 2 — title max length
    if (title.length > 200)
      return setError("Tiêu đề không được vượt quá 200 ký tự.");

    // RULE 3 — validate image URL
    if (!validateUrl(imageUrl))
      return setError("URL hình ảnh không hợp lệ.");

    // RULE 4 — optional: minimum content length
    if (content.length < 10)
      return setError("Nội dung phải có ít nhất 10 ký tự.");

    setLoading(true);

    await onSubmit({
      title: title.trim(),
      content: content.trim(),
      imageUrl: imageUrl.trim(),
    });

    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6 text-neutral-900 animate-fadeIn">
        <h2 className="text-2xl font-bold mb-6">Tạo chủ đề mới</h2>

        {/* ERROR BOX */}
        {error && (
          <div className="mb-4 bg-red-50 text-red-700 px-4 py-2 rounded-lg border border-red-200">
            {error}
          </div>
        )}

        {/* Title */}
        <label className="block text-sm font-semibold mb-1">Tiêu đề</label>
        <input
          spellCheck={false}
          className="w-full border border-neutral-300 px-3 py-2 rounded-lg mb-4 text-neutral-900 
                     focus:ring-2 focus:ring-forest-400 focus:outline-none"
          placeholder="Nhập tiêu đề (tối đa 200 ký tự)..."
          maxLength={200}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Content */}
        <label className="block text-sm font-semibold mb-1">Nội dung</label>
        <textarea
          spellCheck={false}
          className="w-full border border-neutral-300 px-3 py-2 rounded-lg mb-4 h-32 text-neutral-900 
                     focus:ring-2 focus:ring-forest-400 focus:outline-none"
          placeholder="Nhập nội dung..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        {/* Image URL */}
        <label className="block text-sm font-semibold mb-1">Ảnh (URL)</label>
        <input
          spellCheck={false}
          className="w-full border border-neutral-300 px-3 py-2 rounded-lg mb-6 text-neutral-900 
                     focus:ring-2 focus:ring-forest-400 focus:outline-none"
          placeholder="https://example.com/image.jpg"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 rounded-lg bg-neutral-200 hover:bg-neutral-300 transition"
            onClick={onClose}
            disabled={loading}
          >
            Hủy
          </button>

          <button
            className={`px-5 py-2 rounded-lg text-white transition 
                        ${loading ? "bg-forest-400" : "bg-forest-600 hover:bg-forest-700"}`}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Đang tạo..." : "Tạo bài viết"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateBlogModal;
