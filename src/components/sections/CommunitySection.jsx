import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Container } from "../ui/index.jsx";
import communityImg from "../../assets/community.png";
import CreateBlogModal from "../blogs/CreateBlogModal.jsx";
import EditBlogModal from "../blogs/EditBlogModal.jsx";
import { blogService } from "../../service/blog.service.js";
import { useAuth } from "../../contexts/AuthContext.tsx";

const CommunitySection = () => {
  const { user } = useAuth();

  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(0); // page hiện tại
  const [size] = useState(6); // số blog mỗi page
  const [totalPages, setTotalPages] = useState(1);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);

  /* ------------------- LOAD BLOGS ------------------- */
  const loadBlogs = async () => {
    try {
      const data = await blogService.getNewest(page, size);
      setBlogs(data.content || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error("❌ Lỗi load blog:", err);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, [page]);

  /* ------------------- CRUD HANDLERS ------------------- */
  const handleCreate = async (values) => {
    await blogService.createBlog({
      ...values,
      userId: user?.sub,
    });
    setIsCreateOpen(false);
    loadBlogs();
  };

  const handleEdit = async (values) => {
    if (!selectedBlog) return;
    await blogService.updateBlog(selectedBlog.id, values);
    setIsEditOpen(false);
    loadBlogs();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Xóa bài viết này?")) return;
    await blogService.deleteBlog(id);
    loadBlogs();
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
      <section className="relative h-[60vh] flex items-center justify-center">
        <img
          src={communityImg}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/10" />

        <Container className="relative z-10 text-center text-white">
          <motion.h1
            className="text-4xl md:text-5xl font-bold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Cộng Đồng LeafLungs
          </motion.h1>

          <motion.button
            className="mt-6 px-7 py-3 bg-forest-600 hover:bg-forest-700 text-white rounded-xl shadow-lg"
            onClick={() => setIsCreateOpen(true)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            + Tạo chủ đề
          </motion.button>
        </Container>
      </section>

      {/* BLOG LIST */}
      <section className="py-16 bg-neutral-50">
        <Container>
          <h2 className="text-2xl font-semibold mb-8 text-neutral-800">
            Bài viết mới nhất
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {blogs.map((post) => (
              <div
                key={post.id}
                className="bg-white border rounded-xl shadow hover:shadow-lg transition overflow-hidden"
              >
                <img
                  src={post.imageURL}
                  className="w-full h-52 object-cover"
                />

                <div className="p-5">
                  <h3 className="font-bold text-lg line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-neutral-600 text-sm line-clamp-2 mt-1">
                    {post.content}
                  </p>

                  <div className="flex justify-between mt-4">
                    {/* EDIT */}
                    <button
                      onClick={() => {
                        setSelectedBlog(post);
                        setIsEditOpen(true);
                      }}
                      className="flex items-center gap-1 text-blue-600 bg-blue-50 border border-blue-200 px-3 py-1 rounded-lg hover:bg-blue-100"
                    >
                      ✏ Sửa
                    </button>

                    {/* DELETE */}
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="flex items-center gap-1 text-red-600 bg-red-50 border border-red-200 px-3 py-1 rounded-lg hover:bg-red-100"
                    >
                      🗑 Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* PAGINATION */}
          {renderPagination()}
        </Container>
      </section>

      {/* MODALS */}
      <CreateBlogModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreate}
      />
      <EditBlogModal
        isOpen={isEditOpen}
        blog={selectedBlog}
        onClose={() => setIsEditOpen(false)}
        onSuccess={handleEdit}
      />
    </>
  );
};

export default CommunitySection;
