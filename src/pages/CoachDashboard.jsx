import React, { useState, useEffect } from 'react';
import {
  FiUsers,
  FiMessageCircle,
  FiTrendingUp,
  FiHeart,
  FiAward,
  FiCalendar,
  FiCheckCircle,
  FiClock,
} from 'react-icons/fi';
import { Container, Card, Button } from '../components/ui/index.jsx';
import { useAuth } from '../contexts/AuthContext';
import { hasPermission } from '../utils/permissions';

const CoachDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    assignedUsers: 0,
    activeUsers: 0,
    messagesThisWeek: 0,
    successRate: 0,
  });

  useEffect(() => {
    // TODO: Fetch real data from API
    setStats({
      assignedUsers: 28,
      activeUsers: 22,
      messagesThisWeek: 145,
      successRate: 78,
    });
  }, []);

  const statCards = [
    {
      title: 'Người dùng được giao',
      value: stats.assignedUsers,
      icon: FiUsers,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Đang hoạt động',
      value: stats.activeUsers,
      icon: FiTrendingUp,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Tin nhắn tuần này',
      value: stats.messagesThisWeek,
      icon: FiMessageCircle,
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Tỷ lệ thành công',
      value: `${stats.successRate}%`,
      icon: FiAward,
      color: 'from-yellow-500 to-yellow-600',
    },
  ];

  const upcomingSessions = [
    {
      user: 'Nguyễn Văn A',
      time: '10:00 AM',
      date: 'Hôm nay',
      type: 'Tư vấn trực tiếp',
    },
    {
      user: 'Trần Thị B',
      time: '2:00 PM',
      date: 'Hôm nay',
      type: 'Theo dõi tiến độ',
    },
    {
      user: 'Lê Văn C',
      time: '10:00 AM',
      date: 'Ngày mai',
      type: 'Đánh giá tháng',
    },
  ];

  const recentUsers = [
    {
      name: 'Nguyễn Văn A',
      progress: 75,
      status: 'Tốt',
      lastActive: '2 giờ trước',
    },
    {
      name: 'Trần Thị B',
      progress: 45,
      status: 'Cần hỗ trợ',
      lastActive: '1 ngày trước',
    },
    {
      name: 'Lê Văn C',
      progress: 90,
      status: 'Xuất sắc',
      lastActive: '30 phút trước',
    },
    {
      name: 'Phạm Thị D',
      progress: 60,
      status: 'Tốt',
      lastActive: '5 giờ trước',
    },
  ];

  const quickActions = [
    {
      title: 'Xem người dùng được giao',
      icon: FiUsers,
      action: () => console.log('View assigned users'),
      color: 'blue',
    },
    {
      title: 'Tin nhắn',
      icon: FiMessageCircle,
      action: () => console.log('Messages'),
      color: 'purple',
    },
    {
      title: 'Tạo nội dung mới',
      icon: FiHeart,
      action: () => console.log('Create content'),
      color: 'green',
    },
    {
      title: 'Lịch hẹn',
      icon: FiCalendar,
      action: () => console.log('Schedule'),
      color: 'yellow',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 pt-24 pb-16">
      <Container>
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <FiHeart className="w-8 h-8 text-blue-600" />
            <h1 className="text-4xl font-bold text-neutral-900">
              Coach Dashboard
            </h1>
          </div>
          <p className="text-neutral-600">
            Chào mừng, {user?.name || user?.email} - Huấn luyện viên
          </p>
        </div>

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
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-1">
                  {stat.value.toLocaleString()}
                </h3>
                <p className="text-sm text-neutral-600">{stat.title}</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <Card>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                  Thao tác nhanh
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={action.action}
                      className={`p-6 rounded-lg border-2 border-gray-200 hover:border-${action.color}-500 hover:shadow-lg hover:scale-105 transition-all duration-200 text-left`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg bg-${action.color}-100 text-${action.color}-600`}>
                          <action.icon className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-neutral-900">
                          {action.title}
                        </h3>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Upcoming Sessions */}
          <Card>
            <div className="p-6">
              <h2 className="text-xl font-bold text-neutral-900 mb-4 flex items-center gap-2">
                <FiCalendar className="w-5 h-5 text-blue-600" />
                Lịch hẹn sắp tới
              </h2>

              <div className="space-y-3">
                {upcomingSessions.map((session, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg bg-blue-50 border border-blue-100"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-medium text-neutral-900">
                        {session.user}
                      </p>
                      <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded-full">
                        {session.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-neutral-600">
                      <FiClock className="w-4 h-4" />
                      {session.time}
                    </div>
                    <p className="text-xs text-neutral-500 mt-1">
                      {session.type}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Users Progress */}
        <Card>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">
              Tiến độ người dùng gần đây
            </h2>

            <div className="space-y-4">
              {recentUsers.map((user, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-medium text-neutral-900">{user.name}</p>
                      <p className="text-xs text-neutral-500">
                        Hoạt động: {user.lastActive}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.status === 'Xuất sắc'
                          ? 'bg-green-100 text-green-800'
                          : user.status === 'Cần hỗ trợ'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {user.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          user.progress >= 70
                            ? 'bg-green-500'
                            : user.progress >= 50
                            ? 'bg-blue-500'
                            : 'bg-yellow-500'
                        }`}
                        style={{ width: `${user.progress}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-neutral-700 min-w-[50px] text-right">
                      {user.progress}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </Container>
    </div>
  );
};

export default CoachDashboard;
