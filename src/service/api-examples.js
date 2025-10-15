// Example: Cách sử dụng API client trong components

import { api, endpoints } from './api-client-d';
import { useAuth } from '../contexts/AuthContext';

// ============================================
// 1. SỬ DỤNG CƠ BẢN
// ============================================

// GET request
export async function fetchUserProfile() {
  try {
    const profile = await api.get(endpoints.user.profile);
    console.log('Profile:', profile);
    return profile;
  } catch (error) {
    console.error('Error fetching profile:', error.message);
    throw error;
  }
}

// POST request
export async function createPost(title, content) {
  try {
    const newPost = await api.post(endpoints.community.createPost, {
      title,
      content,
      timestamp: new Date().toISOString(),
    });
    console.log('Created post:', newPost);
    return newPost;
  } catch (error) {
    console.error('Error creating post:', error.message);
    throw error;
  }
}

// PUT request
export async function updateProfile(data) {
  try {
    const updated = await api.put(endpoints.user.updateProfile, data);
    return updated;
  } catch (error) {
    console.error('Error updating profile:', error.message);
    throw error;
  }
}

// DELETE request
export async function deleteProgress(progressId) {
  try {
    await api.delete(endpoints.progress.delete(progressId));
    console.log('Progress deleted');
  } catch (error) {
    console.error('Error deleting progress:', error.message);
    throw error;
  }
}

// ============================================
// 2. SỬ DỤNG TRONG REACT COMPONENT
// ============================================

export function ExampleComponent() {
  const { isAuthenticated } = useAuth();
  const [profile, setProfile] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (isAuthenticated) {
      loadProfile();
    }
  }, [isAuthenticated]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const data = await api.get(endpoints.user.profile);
      setProfile(data);
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  // Example: Update profile
  const updateProfile = async (newData) => {
    try {
      setLoading(true);
      const updated = await api.put(endpoints.user.updateProfile, newData);
      setProfile(updated);
      alert('Profile updated successfully!');
    } catch (error) {
      alert('Failed to update profile: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {loading && <p>Loading...</p>}
      {profile && (
        <div>
          <h2>{profile.name}</h2>
          <p>{profile.email}</p>
        </div>
      )}
    </div>
  );
}

// ============================================
// 3. CUSTOM HOOKS CHO API CALLS
// ============================================

export function useUserProfile() {
  const [profile, setProfile] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const loadProfile = React.useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.get(endpoints.user.profile);
      setProfile(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = React.useCallback(async (newData) => {
    try {
      setLoading(true);
      setError(null);
      const updated = await api.put(endpoints.user.updateProfile, newData);
      setProfile(updated);
      return updated;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { profile, loading, error, loadProfile, updateProfile };
}

// Usage:
// const { profile, loading, error, loadProfile, updateProfile } = useUserProfile();

// ============================================
// 4. BATCH REQUESTS
// ============================================

export async function loadDashboardData() {
  try {
    const [profile, stats, recentPosts] = await Promise.all([
      api.get(endpoints.user.profile),
      api.get(endpoints.progress.stats),
      api.get(endpoints.community.posts + '?limit=5'),
    ]);

    return { profile, stats, recentPosts };
  } catch (error) {
    console.error('Error loading dashboard:', error);
    throw error;
  }
}

// ============================================
// 5. WITH QUERY PARAMETERS
// ============================================

export async function searchPosts(query, page = 1, limit = 10) {
  try {
    const posts = await api.get(endpoints.community.posts, {
      params: {
        q: query,
        page,
        limit,
        sort: 'recent',
      },
    });
    return posts;
  } catch (error) {
    console.error('Error searching posts:', error);
    throw error;
  }
}

// ============================================
// 6. WITH CUSTOM HEADERS
// ============================================

export async function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const result = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        console.log('Upload progress:', percentCompleted + '%');
      },
    });
    return result;
  } catch (error) {
    console.error('Upload failed:', error);
    throw error;
  }
}

// ============================================
// 7. ERROR HANDLING PATTERNS
// ============================================

export async function robustApiCall() {
  try {
    const data = await api.get('/some-endpoint');
    return { success: true, data };
  } catch (error) {
    // Error đã được normalize bởi interceptor
    return {
      success: false,
      error: {
        message: error.message,
        status: error.status,
      },
    };
  }
}

// ============================================
// 8. RETRY LOGIC
// ============================================

export async function apiCallWithRetry(
  apiFunction,
  maxRetries = 3,
  delayMs = 1000
) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await apiFunction();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      console.log(`Retry ${i + 1}/${maxRetries} after ${delayMs}ms...`);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}

// Usage:
// const data = await apiCallWithRetry(() => api.get('/flaky-endpoint'));
