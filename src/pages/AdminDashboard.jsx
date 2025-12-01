import React, { useState, useEffect } from 'react';
import {
  FiUsers,
  FiActivity,
  FiTrendingUp,
  FiSettings,
  FiShield,
  FiBarChart2,
  FiUserCheck,
  FiAlertCircle,
} from 'react-icons/fi';
import { Container, Card, Button } from '../components/ui/index.jsx';
import { useAuth } from '../contexts/AuthContext';
import { hasPermission } from '../utils/permissions';
import ManageCoaches from '../components/admin/ManageCoaches';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' or 'coaches'
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeCoaches: 0,
    totalPosts: 0,
    systemHealth: 100,
  });

  useEffect(() => {
    // TODO: Fetch real data from API
    setStats({
      totalUsers: 1250,
      activeCoaches: 45,
      totalPosts: 3420,
      systemHealth: 98,
    });
  }, []);

  const statCards = [
    {
      title: 'Tổng người dùng',
      value: stats.totalUsers,
      icon: FiUsers,
      color: 'from-blue-500 to-blue-600',
      change: '+12%',
    },
    {
      title: 'Huấn luyện viên',
      value: stats.activeCoaches,
      icon: FiUserCheck,
      color: 'from-green-500 to-green-600',
      change: '+5%',
    },
    {
      title: 'Bài viết',
      value: stats.totalPosts,
      icon: FiActivity,
      color: 'from-purple-500 to-purple-600',
      change: '+18%',
    },
    {
      title: 'Hệ thống',
      value: `${stats.systemHealth}%`,
      icon: FiShield,
      color: 'from-teal-500 to-teal-600',
      change: 'Tốt',
    },
  ];

  const quickActions = [
    {
      title: 'Quản lý người dùng',
      description: 'Xem và quản lý tất cả người dùng',
      icon: FiUsers,
      action: () => console.log('Manage users'),
      permission: 'VIEW_ALL_USERS',
    },
    {
      title: 'Quản lý huấn luyện viên',
      description: 'Thêm, sửa, xóa huấn luyện viên',
      icon: FiUserCheck,
      action: () => setActiveTab('coaches'),
      permission: 'MANAGE_COACHES',
    },
    {
      title: 'Phân quyền',
      description: 'Quản lý vai trò và quyền hạn',
      icon: FiShield,
      action: () => console.log('Manage roles'),
      permission: 'MANAGE_ROLES',
    },
    {
      title: 'Thống kê & Báo cáo',
      description: 'Xem báo cáo chi tiết hệ thống',
      icon: FiBarChart2,
      action: () => console.log('View analytics'),
      permission: 'VIEW_ANALYTICS',
    },
    {
      title: 'Cài đặt hệ thống',
      description: 'Cấu hình hệ thống',
      icon: FiSettings,
      action: () => console.log('System settings'),
      permission: 'SYSTEM_SETTINGS',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 pt-24 pb-16">
      <Container>
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <FiShield className="w-8 h-8 text-red-600" />
                <h1 className="text-4xl font-bold text-neutral-900">
                  Admin Dashboard
                </h1>
              </div>
              <p className="text-neutral-600">
                Chào mừng, {user?.name || user?.email} - Quản trị viên hệ thống
              </p>
            </div>

            {/* Tab Switcher */}
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === 'overview'
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                Tổng quan
              </button>
              <button
                onClick={() => setActiveTab('coaches')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === 'coaches'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                Quản lý Coaches
              </button>
            </div>
          </div>
        </div>

        {/* Coaches Management Tab */}
        {activeTab === 'coaches' && <ManageCoaches />}

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <Card key={index} className="relative overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`p-3 rounded-lg bg-gradient-to-br ${stat.color} text-white`}
                  >
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium text-green-600">
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-1">
                  {stat.value.toLocaleString()}
                </h3>
                <p className="text-sm text-neutral-600">{stat.title}</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
              <FiTrendingUp className="w-6 h-6 text-red-600" />
              Thao tác nhanh
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {quickActions.map((action, index) => {
                const hasAccess = hasPermission(action.permission);

                return (
                  <button
                    key={index}
                    onClick={action.action}
                    disabled={!hasAccess}
                    className={`p-6 rounded-lg border-2 text-left transition-all duration-200 ${
                      hasAccess
                        ? 'border-gray-200 hover:border-red-500 hover:shadow-lg hover:scale-105 cursor-pointer'
                        : 'border-gray-100 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-lg ${
                          hasAccess
                            ? 'bg-red-100 text-red-600'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        <action.icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-neutral-900 mb-1">
                          {action.title}
                        </h3>
                        <p className="text-sm text-neutral-600">
                          {action.description}
                        </p>
                        {!hasAccess && (
                          <p className="text-xs text-red-500 mt-2 flex items-center gap-1">
                            <FiAlertCircle className="w-3 h-3" />
                            Không có quyền truy cập
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Card>

            {/* Recent Activity */}
            <Card>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                  Hoạt động gần đây
                </h2>
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-neutral-900">
                          Người dùng mới đăng ký: user{item}@example.com
                        </p>
                        <p className="text-xs text-neutral-500">
                          {item} phút trước
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </>
        )}
      </Container>
    </div>
  );
};

export default AdminDashboard;
