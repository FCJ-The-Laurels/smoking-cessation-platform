// src/service/blog.service.js
const BASE_URL = "http://localhost:8080";

export const blogService = {
  /* -----------------------------------
        CREATE BLOG
  ----------------------------------- */
  async createBlog({ title, content, imageUrl, userId }) {
    const res = await fetch(`${BASE_URL}/blogs/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-User-Id": userId,
      },
      body: JSON.stringify({ title, content, imageUrl }),
    });

    if (!res.ok) throw new Error("Create blog failed");
    return await res.json();
  },

  /* -----------------------------------
        UPDATE BLOG
  ----------------------------------- */
  async updateBlog(id, { title, content, imageUrl }) {
    const res = await fetch(`${BASE_URL}/blogs/${id}/update-blog`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, content, imageUrl }),
    });

    if (!res.ok) throw new Error("Update failed");
    return await res.json();
  },

  /* -----------------------------------
        DELETE BLOG
  ----------------------------------- */
  async deleteBlog(id) {
    const res = await fetch(`${BASE_URL}/blogs/${id}`, {
      method: "DELETE",
    });

    if (!res.ok && res.status !== 204) throw new Error("Delete failed");
    return true;
  },

  /* -----------------------------------
        GET BLOG BY ID
  ----------------------------------- */
  async getBlog(id) {
    const res = await fetch(`${BASE_URL}/blogs/${id}/search-by-id`);
    if (!res.ok) throw new Error("Not found");
    return res.json();
  },

  /* -----------------------------------
        GET BLOG DISPLAY (Author + Avatar)
  ----------------------------------- */
  async getBlogDisplay(id) {
    const res = await fetch(`${BASE_URL}/blogs/${id}/display`);
    if (!res.ok) throw new Error("Display not found");
    return res.json();
  },

  /* -----------------------------------
        GET BLOGS BY AUTHOR
  ----------------------------------- */
  async getByAuthor(authorId) {
    const res = await fetch(`${BASE_URL}/blogs/author/${authorId}`);
    if (!res.ok) throw new Error("Author fetch failed");
    return res.json();
  },

  /* -----------------------------------
        SEARCH BLOG BY TITLE
  ----------------------------------- */
  async searchByTitle(title) {
    const res = await fetch(
      `${BASE_URL}/blogs/search-by-title?title=${encodeURIComponent(title)}`
    );
    if (!res.ok) throw new Error("Search failed");
    return res.json();
  },

  /* -----------------------------------
        PAGINATION (offset)
  ----------------------------------- */
  async getPaginated(page = 0, size = 6) {
    const res = await fetch(
      `${BASE_URL}/blogs/paginated?page=${page}&size=${size}`
    );

    if (!res.ok) throw new Error("Pagination failed");
    return res.json();
  },

  /* -----------------------------------
        NEWEST BLOGS (offset)
  ----------------------------------- */
  async getNewest(page = 0, size = 6) {
    const res = await fetch(
      `${BASE_URL}/blogs/newest/paginated?page=${page}&size=${size}`
    );

    if (!res.ok) throw new Error("Newest failed");
    return res.json();
  },

  /* -----------------------------------
        CURSOR PAGINATION (INFINITE SCROLL)
  ----------------------------------- */
  async getNewestCursor(cursor = null, size = 6) {
    const url = cursor
      ? `${BASE_URL}/blogs/newest/cursor?cursor=${cursor}&size=${size}`
      : `${BASE_URL}/blogs/newest/cursor?size=${size}`;

    const res = await fetch(url);

    if (!res.ok) throw new Error("Cursor pagination failed");
    return res.json();
  }
};
