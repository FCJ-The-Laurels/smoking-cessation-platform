/**
 * RBAC Usage Examples
 *
 * File này chứa các ví dụ về cách sử dụng RBAC trong ứng dụng.
 * Copy/paste các patterns này vào components của bạn.
 */

import { useNavigate } from 'react-router-dom';
import {
  getUserRole,
  hasRole,
  hasAnyRole,
  hasMinRole,
  hasPermission,
  getCurrentUserInfo,
} from '../utils/permissions';
import { RoleBadge } from '../components/RoleBadge';

// ============================================================================
// Example 1: Conditional Rendering dựa trên role
// ============================================================================

export const DashboardExample = () => {
  const userRole = getUserRole();

  return (
    <div>
      <h1>Dashboard</h1>

      {/* Hiển thị cho tất cả users */}
      <section>
        <h2>Thông tin cá nhân</h2>
        <p>Xem và chỉnh sửa profile của bạn</p>
      </section>

      {/* Chỉ hiển thị cho Coach và Admin */}
      {hasMinRole('coach') && (
        <section>
          <h2>Công cụ Coach</h2>
          <p>Quản lý và hỗ trợ người dùng của bạn</p>
        </section>
      )}

      {/* Chỉ hiển thị cho Admin */}
      {hasRole('admin') && (
        <section>
          <h2>Quản trị hệ thống</h2>
          <p>Cấu hình và quản lý toàn bộ hệ thống</p>
        </section>
      )}

      {/* Hiển thị role badge */}
      <div className="mt-4">
        <span className="text-sm text-gray-600">Vai trò hiện tại: </span>
        <RoleBadge role={userRole} />
      </div>
    </div>
  );
};

// ============================================================================
// Example 2: Button/Action permissions
// ============================================================================

export const PostActionsExample = ({ post, currentUserId }) => {
  const canEdit = hasPermission('EDIT_OWN_POST') && post.authorId === currentUserId;
  const canDelete = hasPermission('DELETE_OWN_POST') && post.authorId === currentUserId;
  const canModerate = hasPermission('DELETE_ANY_POST');

  return (
    <div className="flex gap-2">
      {canEdit && (
        <button className="btn btn-secondary">Chỉnh sửa</button>
      )}

      {canDelete && (
        <button className="btn btn-danger">Xóa</button>
      )}

      {canModerate && (
        <button className="btn btn-warning">
          Kiểm duyệt (Mod)
        </button>
      )}
    </div>
  );
};

// ============================================================================
// Example 3: Navigation Menu với role-based items
// ============================================================================

export const NavigationMenuExample = () => {
  const navigate = useNavigate();
  const userInfo = getCurrentUserInfo();

  const menuItems = [
    // Public items
    { label: 'Trang chủ', path: '/', roles: ['customer', 'coach', 'admin'] },
    { label: 'Hồ sơ', path: '/profile', roles: ['customer', 'coach', 'admin'] },
    { label: 'Cộng đồng', path: '/community', roles: ['customer', 'coach', 'admin'] },

    // Coach items
    { label: 'Quản lý Users', path: '/manage-users', roles: ['coach', 'admin'] },
    { label: 'Tạo nội dung', path: '/create-content', roles: ['coach', 'admin'] },

    // Admin items
    { label: 'Admin Panel', path: '/admin', roles: ['admin'] },
    { label: 'Phân quyền', path: '/admin/roles', roles: ['admin'] },
    { label: 'Cài đặt', path: '/admin/settings', roles: ['admin'] },
  ];

  // Filter menu items dựa trên role
  const visibleItems = menuItems.filter(item =>
    hasAnyRole(item.roles)
  );

  return (
    <nav className="flex flex-col space-y-2">
      <div className="px-4 py-2 bg-gray-100 rounded">
        <p className="text-sm text-gray-600">
          Xin chào, <strong>{userInfo?.email}</strong>
        </p>
        <RoleBadge role={userInfo?.role} size="small" />
      </div>

      {visibleItems.map(item => (
        <button
          key={item.path}
          onClick={() => navigate(item.path)}
          className="px-4 py-2 text-left hover:bg-gray-100 rounded"
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
};

// ============================================================================
// Example 4: Form với role-based field visibility
// ============================================================================

export const UserFormExample = ({ user, onSubmit }) => {
  const canEditRole = hasRole('admin');
  const canEditStatus = hasAnyRole(['coach', 'admin']);

  return (
    <form onSubmit={onSubmit}>
      {/* Basic fields - All roles */}
      <input
        type="text"
        name="name"
        placeholder="Tên"
        defaultValue={user.name}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        defaultValue={user.email}
      />

      {/* Status field - Coach and Admin only */}
      {canEditStatus && (
        <select name="status" defaultValue={user.status}>
          <option value="active">Hoạt động</option>
          <option value="inactive">Không hoạt động</option>
          <option value="suspended">Tạm khóa</option>
        </select>
      )}

      {/* Role field - Admin only */}
      {canEditRole && (
        <select name="role" defaultValue={user.role}>
          <option value="customer">Người dùng</option>
          <option value="coach">Huấn luyện viên</option>
          <option value="admin">Quản trị viên</option>
        </select>
      )}

      <button type="submit" className="btn btn-primary">
        Lưu thay đổi
      </button>
    </form>
  );
};

// ============================================================================
// Example 5: List với role-based actions
// ============================================================================

export const UserListExample = ({ users }) => {
  const canViewDetails = hasAnyRole(['coach', 'admin']);
  const canEditUser = hasRole('admin');
  const canDeleteUser = hasRole('admin');

  return (
    <div className="space-y-4">
      <h2>Danh sách người dùng</h2>

      {users.map(user => (
        <div key={user.id} className="p-4 border rounded flex justify-between items-center">
          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-sm text-gray-600">{user.email}</p>
            <RoleBadge role={user.role} size="small" />
          </div>

          <div className="flex gap-2">
            {canViewDetails && (
              <button className="btn btn-sm btn-secondary">
                Xem chi tiết
              </button>
            )}

            {canEditUser && (
              <button className="btn btn-sm btn-primary">
                Chỉnh sửa
              </button>
            )}

            {canDeleteUser && (
              <button className="btn btn-sm btn-danger">
                Xóa
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

// ============================================================================
// Example 6: Redirect based on role
// ============================================================================

export const RoleBasedRedirectExample = () => {
  const navigate = useNavigate();
  const role = getUserRole();

  // Redirect sau khi login dựa trên role
  const redirectAfterLogin = () => {
    if (role === 'admin') {
      navigate('/admin');
    } else if (role === 'coach') {
      navigate('/manage-users');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <button onClick={redirectAfterLogin}>
      Đi tới trang chính
    </button>
  );
};

// ============================================================================
// Example 7: API Call với role-based endpoints
// ============================================================================

export const DataFetchingExample = () => {
  const fetchData = async () => {
    const role = getUserRole();

    let endpoint = '/api/profile'; // Default cho customer

    if (role === 'coach') {
      endpoint = '/api/coach/dashboard';
    } else if (role === 'admin') {
      endpoint = '/api/admin/dashboard';
    }

    const response = await fetch(endpoint, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('idToken')}`
      }
    });

    const data = await response.json();
    return data;
  };

  return (
    <button onClick={fetchData}>
      Load Dashboard Data
    </button>
  );
};

// ============================================================================
// Example 8: Toast/Notification với permission check
// ============================================================================

export const NotificationExample = () => {
  const handleAction = () => {
    if (!hasPermission('CREATE_CONTENT')) {
      alert('Bạn không có quyền tạo nội dung');
      return;
    }

    // Proceed with action
    console.log('Creating content...');
  };

  return (
    <button onClick={handleAction}>
      Tạo nội dung mới
    </button>
  );
};

// ============================================================================
// Export all examples
// ============================================================================

export default {
  DashboardExample,
  PostActionsExample,
  NavigationMenuExample,
  UserFormExample,
  UserListExample,
  RoleBasedRedirectExample,
  DataFetchingExample,
  NotificationExample,
};
