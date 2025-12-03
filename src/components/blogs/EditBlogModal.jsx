import { useState, useEffect } from "react";
import apiConfig from "../../config/api.config.js";

export default function EditBlogModal({ isOpen, blog, onClose, onSuccess }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  // Sync data when blog changes
  useEffect(() => {
    if (blog) {
      setTitle(blog.title || "");
      setContent(blog.content || "");
      setImageUrl(blog.imageURL || blog.imageUrl || "");
    }
  }, [blog]);

  // If modal closed or blog null → do not render component
  if (!isOpen || !blog) return null;

  const submit = async () => {
    if (!title.trim()) {
      alert("Tiêu đề không được để trống");
      return;
    }

    const body = { title, content, imageUrl };

    try {
      const res = await fetch(`${apiConfig.baseURL}/blogs/${blog.id}/update-blog`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Update failed");

      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Cập nhật blog thất bại");
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[200]"
      onClick={onClose}
    >
      <div
        className="bg-white p-6 rounded-2xl w-full max-w-lg shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold mb-5 text-neutral-800">
          Chỉnh sửa Blog
        </h2>

        {/* TITLE */}
        <label className="block text-sm font-semibold mb-1 text-neutral-700">
          Tiêu đề
        </label>
        <input
          spellCheck={false}
          className="w-full border border-neutral-300 p-2 rounded-lg 
                     text-neutral-900 placeholder-neutral-400
                     focus:ring-2 focus:ring-blue-500"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* CONTENT */}
        <label className="block text-sm font-semibold mb-1 mt-4 text-neutral-700">
          Nội dung
        </label>
        <textarea
          spellCheck={false}
          className="w-full border border-neutral-300 p-2 rounded-lg 
                     text-neutral-900 placeholder-neutral-400
                     focus:ring-2 focus:ring-blue-500"
          rows={5}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        {/* IMAGE URL */}
        <label className="block text-sm font-semibold mb-1 mt-4 text-neutral-700">
          Ảnh (URL)
        </label>
        <input
          spellCheck={false}
          className="w-full border border-neutral-300 p-2 rounded-lg 
                     text-neutral-900 placeholder-neutral-400
                     focus:ring-2 focus:ring-blue-500"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        {/* BUTTONS */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-neutral-200 text-neutral-800 rounded-lg 
                       hover:bg-neutral-300"
          >
            Hủy
          </button>

          <button
            onClick={submit}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg 
                       hover:bg-blue-700 shadow"
          >
            Lưu thay đổi
          </button>
        </div>
      </div>
    </div>
  );
}
  