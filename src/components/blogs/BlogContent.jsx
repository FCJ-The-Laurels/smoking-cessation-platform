// src/components/blogs/BlogContent.jsx
import React from "react";

const BlogContent = ({ content }) => {
  return (
    <div
      className="prose prose-lg max-w-none
                 prose-headings:text-neutral-800 prose-headings:font-bold
                 prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
                 prose-p:text-neutral-700 prose-p:leading-relaxed
                 prose-a:text-forest-600 prose-a:no-underline hover:prose-a:underline
                 prose-strong:text-neutral-900 prose-strong:font-semibold
                 prose-ul:list-disc prose-ol:list-decimal
                 prose-li:text-neutral-700
                 prose-blockquote:border-l-4 prose-blockquote:border-forest-500 prose-blockquote:pl-4 prose-blockquote:italic
                 prose-code:bg-neutral-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
                 prose-pre:bg-neutral-900 prose-pre:text-neutral-100
                 prose-img:rounded-xl prose-img:shadow-lg prose-img:my-8"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};

export default BlogContent;
