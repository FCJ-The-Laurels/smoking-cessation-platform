import React, { useState, useEffect } from 'react';
import {
  FiUserPlus,
  FiUsers,
  FiMail,
  FiShield,
  FiTrash2,
  FiSearch,
  FiFilter,
  FiAlertCircle,
} from 'react-icons/fi';
import { Card, Button } from '../ui/index.jsx';
import { BACKEND_API } from '../../config/api.config.js';
import authService from '../../service/auth-service.js';

/**
 * ManageCoaches Component
 *
 * Component để admin quản lý coaches:
 * - Xem danh sách coaches
 * - Assign user vào coach group
 * - Remove user khỏi coach group
 *
 * Sử dụng Lambda function thông qua API Gateway với Cognito Authorizer
 */
const ManageCoaches = () => {
  const [coaches, setCoaches] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCoachEmail, setNewCoachEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);

  // Get JWT token from auth service
  const getAuthToken = () => {
    try {
      const token = authService.getIdToken();
      if (!token) {
        throw new Error('Không tìm thấy token xác thực');
      }
      return token;
    } catch (error) {
      console.error('Error getting auth token:', error);
      throw new Error('Không thể lấy token xác thực');
    }
  };

  /**
   * Fetch danh sách coaches từ API
   */
  const fetchCoaches = async () => {
    try {
      setError(null);
      const token = getAuthToken();
      const baseUrl = BACKEND_API.adminOperations.baseUrl;

      const response = await fetch(`${baseUrl}/admin/coaches`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      if (data.success) {
        setCoaches(data.coaches || []);
      } else {
        throw new Error(data.error || 'Failed to fetch coaches');
      }
    } catch (error) {
      console.error('Error fetching coaches:', error);
      setError('Không thể tải danh sách coaches: ' + error.message);
    } finally {
      setInitialLoading(false);
    }
  };

  // Load coaches khi component mount
  useEffect(() => {
    fetchCoaches();
  }, []);

  // Filter coaches based on search
  const filteredCoaches = coaches.filter(
    (coach) =>
      coach.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coach.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  /**
   * Handle adding user to coach group
   */
  const handleAddCoach = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const token = getAuthToken();
      const baseUrl = BACKEND_API.adminOperations.baseUrl;

      const response = await fetch(`${baseUrl}/admin/coaches`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: newCoachEmail }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || data.error || 'Failed to assign coach');
      }

      // Success - refresh danh sách coaches
      await fetchCoaches();
      setNewCoachEmail('');
      setShowAddModal(false);

      // Show different message for new user vs existing user
      if (data.isNewUser) {
        alert(`✅ ${data.message}\n\n📧 Coach sẽ nhận email từ no-reply@verificationemail.com với:\n- Temporary password\n- Link đăng nhập\n- Hướng dẫn đổi password lần đầu`);
      } else {
        alert(`✅ Đã thêm ${newCoachEmail} vào nhóm coach thành công!`);
      }
    } catch (error) {
      console.error('Error adding coach:', error);
      setError('Lỗi khi thêm coach: ' + error.message);
      alert('❌ Lỗi khi thêm coach: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle removing user from coach group
   */
  const handleRemoveCoach = async (coach) => {
    if (!confirm(`Xác nhận xóa quyền coach của ${coach.name}?`)) {
      return;
    }

    try {
      setError(null);
      const token = getAuthToken();
      const baseUrl = BACKEND_API.adminOperations.baseUrl;

      const response = await fetch(`${baseUrl}/admin/coaches`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: coach.email,
          username: coach.username
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || data.error || 'Failed to remove coach');
      }

      // Success - refresh danh sách coaches
      await fetchCoaches();
      alert(`✅ Đã xóa quyền coach của ${coach.name} thành công!`);
    } catch (error) {
      console.error('Error removing coach:', error);
      setError('Lỗi khi xóa coach: ' + error.message);
      alert('❌ Lỗi khi xóa coach: ' + error.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Error Alert */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
          <FiAlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-red-800">{error}</p>
          </div>
          <button
            onClick={() => setError(null)}
            className="text-red-600 hover:text-red-800"
          >
            ✕
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 flex items-center gap-2">
            <FiUsers className="w-6 h-6 text-blue-600" />
            Quản lý Huấn luyện viên
          </h2>
          <p className="text-neutral-600 mt-1">
            Assign user vào coach group hoặc remove quyền coach
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2"
          disabled={initialLoading}
        >
          <FiUserPlus className="w-5 h-5" />
          Thêm Coach
        </Button>
      </div>

      {/* Search Bar */}
      <Card>
        <div className="p-4">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên hoặc email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </Card>

      {/* Coaches List */}
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-neutral-900">
              Danh sách Coaches ({initialLoading ? '...' : filteredCoaches.length})
            </h3>
            {!initialLoading && (
              <button
                onClick={fetchCoaches}
                className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
              >
                🔄 Làm mới
              </button>
            )}
          </div>

          {initialLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-neutral-300 border-t-blue-600 mb-3"></div>
              <p className="text-neutral-600">Đang tải danh sách coaches...</p>
            </div>
          ) : filteredCoaches.length === 0 ? (
            <div className="text-center py-12">
              <FiUsers className="w-12 h-12 mx-auto text-neutral-400 mb-3" />
              <p className="text-neutral-600">
                {searchQuery
                  ? 'Không tìm thấy coach nào'
                  : 'Chưa có coach nào'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredCoaches.map((coach) => (
                <div
                  key={coach.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-neutral-200 hover:border-blue-300 hover:bg-blue-50 transition-all"
                >
                  <div className="flex items-center gap-4 flex-1">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-lg">
                      {coach.name
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')}
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-neutral-900">
                          {coach.name}
                        </h4>
                        <span className="px-2 py-0.5 text-xs bg-blue-100 text-blue-700 rounded-full">
                          Coach
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-neutral-600">
                        <span className="flex items-center gap-1">
                          <FiMail className="w-4 h-4" />
                          {coach.email}
                        </span>
                        <span>
                          {coach.assignedUsers} người dùng được giao
                        </span>
                        <span>Tham gia: {coach.joinedDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <button
                    onClick={() => handleRemoveCoach(coach)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Xóa quyền coach"
                  >
                    <FiTrash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* Add Coach Modal */}
      {showAddModal && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => !loading && setShowAddModal(false)}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
              <div className="p-6">
                <h3 className="text-xl font-bold text-neutral-900 mb-4">
                  Thêm Coach Mới
                </h3>

                <form onSubmit={handleAddCoach} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Email người dùng
                    </label>
                    <input
                      type="email"
                      value={newCoachEmail}
                      onChange={(e) => setNewCoachEmail(e.target.value)}
                      placeholder="coach@example.com"
                      required
                      disabled={loading}
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-neutral-100"
                    />
                    <p className="text-xs text-neutral-500 mt-1">
                      Nhập email của user (mới hoặc đã tồn tại)
                    </p>
                  </div>

                  {/* Info Box */}
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex gap-3">
                      <FiShield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-blue-800">
                        <p className="font-medium mb-1">
                          Cách hoạt động
                        </p>
                        <ul className="text-xs space-y-1 list-disc list-inside">
                          <li>Nếu user <strong>chưa tồn tại</strong>: Hệ thống sẽ tạo tài khoản mới và gửi email mời với temporary password</li>
                          <li>Nếu user <strong>đã tồn tại</strong>: Chỉ assign vào coach group</li>
                          <li>Coach sẽ có quyền truy cập Coach Dashboard</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={loading}
                      className="flex-1"
                    >
                      {loading ? 'Đang thêm...' : 'Thêm Coach'}
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => setShowAddModal(false)}
                      disabled={loading}
                    >
                      Hủy
                    </Button>
                  </div>
                </form>
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};

export default ManageCoaches;
