// src/components/blogs/BlogCard.jsx
import React from "react";
import { Link } from "react-router-dom";

// Helper to strip HTML tags
const stripHtml = (html) => {
  const tmp = document.createElement("DIV");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
};

// Helper to format date
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("vi-VN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const BlogCard = ({ blog }) => {
  // Extract excerpt from content (max 150 chars)
  const excerpt = stripHtml(blog.content).substring(0, 150);
  const displayExcerpt = excerpt.length === 150 ? excerpt + "..." : excerpt;

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
      {/* Blog Image */}
      {blog.imageURL && (
        <div className="h-52 w-full overflow-hidden">
          <img
            src={blog.imageURL}
            alt={blog.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      {/* Blog Content */}
      <div className="p-5">
        {/* Title */}
        <h3 className="font-bold text-lg text-neutral-900 mb-2 line-clamp-2">
          {blog.title}
        </h3>

        {/* Excerpt */}
        <p className="text-neutral-600 text-sm mb-4 line-clamp-3">
          {displayExcerpt}
        </p>

        {/* Metadata */}
        <div className="flex items-center gap-4 text-xs text-neutral-500 mb-4">
          {blog.authorName && (
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>{blog.authorName}</span>
            </div>
          )}
          {blog.creationDate && (
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>{formatDate(blog.creationDate)}</span>
            </div>
          )}
        </div>

        {/* Read More Button */}
        <Link to={`/blogs/${blog.id}`}>
          <button className="w-full px-4 py-2 bg-neutral-100 text-neutral-700 rounded-lg hover:bg-forest-50 hover:text-forest-700 transition font-medium text-sm">
            Đọc thêm →
          </button>
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;
