// src/components/blogs/TiptapEditor.jsx
import React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";

const MenuBar = ({ editor }) => {
  if (!editor) return null;

  const buttonClass = (isActive) =>
    `px-3 py-1 rounded transition ${
      isActive
        ? "bg-forest-600 text-white"
        : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
    }`;

  return (
    <div className="flex flex-wrap gap-2 p-3 border-b border-neutral-300 bg-neutral-50">
      {/* Text Formatting */}
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={buttonClass(editor.isActive("bold"))}
        type="button"
      >
        <strong>B</strong>
      </button>
      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={buttonClass(editor.isActive("italic"))}
        type="button"
      >
        <em>I</em>
      </button>
      <button
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={buttonClass(editor.isActive("strike"))}
        type="button"
      >
        <s>S</s>
      </button>

      <div className="w-px h-6 bg-neutral-300" />

      {/* Headings */}
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={buttonClass(editor.isActive("heading", { level: 1 }))}
        type="button"
      >
        H1
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={buttonClass(editor.isActive("heading", { level: 2 }))}
        type="button"
      >
        H2
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className={buttonClass(editor.isActive("heading", { level: 3 }))}
        type="button"
      >
        H3
      </button>

      <div className="w-px h-6 bg-neutral-300" />

      {/* Lists */}
      <button
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={buttonClass(editor.isActive("bulletList"))}
        type="button"
      >
        • List
      </button>
      <button
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={buttonClass(editor.isActive("orderedList"))}
        type="button"
      >
        1. List
      </button>

      <div className="w-px h-6 bg-neutral-300" />

      {/* Other */}
      <button
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        className={buttonClass(editor.isActive("blockquote"))}
        type="button"
      >
        Quote
      </button>
      <button
        onClick={() => editor.chain().focus().toggleCode().run()}
        className={buttonClass(editor.isActive("code"))}
        type="button"
      >
        Code
      </button>

      <div className="w-px h-6 bg-neutral-300" />

      {/* Link */}
      <button
        onClick={() => {
          const url = window.prompt("URL:");
          if (url) {
            editor.chain().focus().setLink({ href: url }).run();
          }
        }}
        className={buttonClass(editor.isActive("link"))}
        type="button"
      >
        Link
      </button>

      {/* Image */}
      <button
        onClick={() => {
          const url = window.prompt("Image URL:");
          if (url) {
            editor.chain().focus().setImage({ src: url }).run();
          }
        }}
        className="px-3 py-1 rounded bg-neutral-100 text-neutral-700 hover:bg-neutral-200 transition"
        type="button"
      >
        Image
      </button>

      <div className="w-px h-6 bg-neutral-300" />

      {/* Actions */}
      <button
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
        className="px-3 py-1 rounded bg-neutral-100 text-neutral-700 hover:bg-neutral-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
        type="button"
      >
        Undo
      </button>
      <button
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
        className="px-3 py-1 rounded bg-neutral-100 text-neutral-700 hover:bg-neutral-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
        type="button"
      >
        Redo
      </button>
      <button
        onClick={() => editor.chain().focus().clearNodes().unsetAllMarks().run()}
        className="px-3 py-1 rounded bg-neutral-100 text-neutral-700 hover:bg-neutral-200 transition"
        type="button"
      >
        Clear
      </button>
    </div>
  );
};

const TiptapEditor = ({ content, onChange }) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-forest-600 underline",
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: "rounded-lg max-w-full",
        },
      }),
    ],
    content: content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  return (
    <div className="border border-neutral-300 rounded-lg overflow-hidden bg-white">
      <MenuBar editor={editor} />
      <EditorContent
        editor={editor}
        className="min-h-[400px] p-4 prose prose-sm max-w-none
                   prose-headings:text-neutral-800
                   prose-p:text-neutral-700
                   prose-a:text-forest-600
                   prose-img:rounded-lg
                   focus:outline-none"
      />
    </div>
  );
};

export default TiptapEditor;
