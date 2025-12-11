// Blog permission utility functions

/**
 * Check if user can edit a blog post
 * Only the author can edit their own blog
 */
export const canEditBlog = (user, blog) => {
  if (!user || !blog) return false;
  return user.sub === blog.author;
};

/**
 * Check if user can delete a blog post
 * Author or admin can delete
 */
export const canDeleteBlog = (user, blog) => {
  if (!user || !blog) return false;
  const isAuthor = user.sub === blog.author;
  const isAdmin = user.role === 'admin';
  return isAuthor || isAdmin;
};

/**
 * Check if user can create a blog post
 * All authenticated users can create blogs
 */
export const canCreateBlog = (user) => {
  return !!user;
};
