
import React from "react";

// Helper to format date
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("vi-VN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const BlogHeader = ({ blog }) => {
  return (
    <div className="mb-8">
      {/* Blog Title */}
      <h1 className="text-4xl font-bold text-neutral-900 mb-4">
        {blog.title}
      </h1>

      {/* Author Info & Date */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          {/* Author Avatar */}
          <div className="w-10 h-10 rounded-full bg-forest-600 flex items-center justify-center text-white font-semibold">
            {blog.authorName?.[0]?.toUpperCase() || "?"}
          </div>

          {/* Author Details */}
          <div>
            <p className="font-medium text-neutral-900">
              {blog.authorName || "Unknown Author"}
            </p>
            {blog.creationDate && (
              <p className="text-sm text-neutral-500">
                {formatDate(blog.creationDate)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogHeader;
