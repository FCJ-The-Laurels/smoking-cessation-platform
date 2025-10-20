import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCalendar,
  FiLock,
  FiSettings,
  FiCamera,
  FiSave,
  FiEdit2,
} from "react-icons/fi";
import { Container, Button, Card } from "../components/ui/index.jsx";
import { useAuth } from "../contexts/AuthContext";
import { userService } from "../service/user.service";

const ProfilePage = () => {
  const { user, refreshUser } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");

  // Profile data states
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    avatar: "",
  });

  const [userInfo, setUserInfo] = useState({
    dateOfBirth: "",
    gender: "",
    province: "",
    district: "",
    ward: "",
  });

  const [editData, setEditData] = useState({});

  // Fetch user data on mount
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setIsLoading(true);

        // Fetch profile and user info in parallel
        const [profileData, infoData] = await Promise.all([
          userService.getProfile(),
          userService.getUserInfo(),
        ]);

        if (profileData?.data) {
          setProfile(profileData.data);
          setEditData(profileData.data);
        }

        if (infoData?.data) {
          setUserInfo(infoData.data);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, []);

  // Handle profile update
  const handleSave = async () => {
    try {
      setIsLoading(true);
      const response = await userService.updateProfile(editData);

      if (response?.data) {
        setProfile(response.data);
        await refreshUser();
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Có lỗi xảy ra khi cập nhật hồ sơ");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle avatar upload
  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsLoading(true);
      const response = await userService.uploadAvatar(file);

      if (response?.data?.avatar) {
        setProfile({ ...profile, avatar: response.data.avatar });
        await refreshUser();
      }
    } catch (error) {
      console.error("Error uploading avatar:", error);
      alert("Có lỗi xảy ra khi tải ảnh đại diện");
    } finally {
      setIsLoading(false);
    }
  };

  // Get user initials for avatar fallback
  const getUserInitials = () => {
    const name = profile.name || user?.name || user?.email || "User";
    const parts = name.split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  if (isLoading && !profile.name) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-forest-50 via-white to-forest-50 pt-32 pb-16">
        <Container>
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-forest-600"></div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-forest-50 via-white to-forest-50 pt-32 pb-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-neutral-900 mb-2">
              Hồ sơ cá nhân
            </h1>
            <p className="text-neutral-600">
              Quản lý thông tin cá nhân và cài đặt tài khoản của bạn
            </p>
          </div>

          {/* Profile Card */}
          <Card className="mb-6">
            <div className="p-8">
              {/* Avatar Section */}
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8 pb-8 border-b border-neutral-200">
                <div className="relative group">
                  {profile.avatar ? (
                    <img
                      src={profile.avatar}
                      alt={profile.name}
                      className="w-32 h-32 rounded-full object-cover ring-4 ring-forest-100"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-forest-500 to-forest-700 flex items-center justify-center text-white font-bold text-4xl ring-4 ring-forest-100">
                      {getUserInitials()}
                    </div>
                  )}

                  {/* Avatar Upload Button */}
                  <label
                    htmlFor="avatar-upload"
                    className="absolute bottom-0 right-0 w-10 h-10 bg-forest-600 hover:bg-forest-700 text-white rounded-full flex items-center justify-center cursor-pointer shadow-lg transition-all group-hover:scale-110"
                  >
                    <FiCamera className="w-5 h-5" />
                    <input
                      id="avatar-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-2xl font-bold text-neutral-900 mb-1">
                    {profile.name || user?.name || "Người dùng"}
                  </h2>
                  <p className="text-neutral-600 mb-4">
                    {profile.email || user?.email}
                  </p>

                  {!isEditing && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setIsEditing(true);
                        setEditData(profile);
                      }}
                    >
                      <FiEdit2 className="w-4 h-4 mr-2" />
                      Chỉnh sửa hồ sơ
                    </Button>
                  )}
                </div>
              </div>

              {/* Tabs */}
              <div className="flex space-x-1 mb-6 border-b border-neutral-200">
                <button
                  onClick={() => setActiveTab("personal")}
                  className={`px-4 py-2 font-medium transition-all ${
                    activeTab === "personal"
                      ? "text-forest-700 border-b-2 border-forest-600"
                      : "text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  <FiUser className="inline w-4 h-4 mr-2" />
                  Thông tin cá nhân
                </button>
                <button
                  onClick={() => setActiveTab("address")}
                  className={`px-4 py-2 font-medium transition-all ${
                    activeTab === "address"
                      ? "text-forest-700 border-b-2 border-forest-600"
                      : "text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  <FiMapPin className="inline w-4 h-4 mr-2" />
                  Địa chỉ
                </button>
                <button
                  onClick={() => setActiveTab("security")}
                  className={`px-4 py-2 font-medium transition-all ${
                    activeTab === "security"
                      ? "text-forest-700 border-b-2 border-forest-600"
                      : "text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  <FiLock className="inline w-4 h-4 mr-2" />
                  Bảo mật
                </button>
              </div>

              {/* Tab Content */}
              {activeTab === "personal" && (
                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      <FiUser className="inline w-4 h-4 mr-2" />
                      Họ và tên
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.name || ""}
                        onChange={(e) =>
                          setEditData({ ...editData, name: e.target.value })
                        }
                        className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                      />
                    ) : (
                      <p className="text-neutral-900 bg-neutral-50 px-4 py-2 rounded-lg">
                        {profile.name || "Chưa cập nhật"}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      <FiMail className="inline w-4 h-4 mr-2" />
                      Email
                    </label>
                    <p className="text-neutral-900 bg-neutral-50 px-4 py-2 rounded-lg">
                      {profile.email || user?.email || "Chưa cập nhật"}
                    </p>
                    <p className="text-sm text-neutral-500 mt-1">
                      Email không thể thay đổi
                    </p>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      <FiPhone className="inline w-4 h-4 mr-2" />
                      Số điện thoại
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={editData.phone || ""}
                        onChange={(e) =>
                          setEditData({ ...editData, phone: e.target.value })
                        }
                        className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                      />
                    ) : (
                      <p className="text-neutral-900 bg-neutral-50 px-4 py-2 rounded-lg">
                        {profile.phone || "Chưa cập nhật"}
                      </p>
                    )}
                  </div>

                  {/* Date of Birth */}
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      <FiCalendar className="inline w-4 h-4 mr-2" />
                      Ngày sinh
                    </label>
                    <p className="text-neutral-900 bg-neutral-50 px-4 py-2 rounded-lg">
                      {userInfo.dateOfBirth || "Chưa cập nhật"}
                    </p>
                  </div>

                  {/* Gender */}
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      <FiUser className="inline w-4 h-4 mr-2" />
                      Giới tính
                    </label>
                    <p className="text-neutral-900 bg-neutral-50 px-4 py-2 rounded-lg">
                      {userInfo.gender === "male"
                        ? "Nam"
                        : userInfo.gender === "female"
                        ? "Nữ"
                        : "Khác"}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  {isEditing && (
                    <div className="flex gap-3 pt-4">
                      <Button
                        variant="primary"
                        onClick={handleSave}
                        disabled={isLoading}
                      >
                        <FiSave className="w-4 h-4 mr-2" />
                        {isLoading ? "Đang lưu..." : "Lưu thay đổi"}
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() => {
                          setIsEditing(false);
                          setEditData(profile);
                        }}
                        disabled={isLoading}
                      >
                        Hủy
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "address" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      <FiMapPin className="inline w-4 h-4 mr-2" />
                      Tỉnh/Thành phố
                    </label>
                    <p className="text-neutral-900 bg-neutral-50 px-4 py-2 rounded-lg">
                      {userInfo.province || "Chưa cập nhật"}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      <FiMapPin className="inline w-4 h-4 mr-2" />
                      Quận/Huyện
                    </label>
                    <p className="text-neutral-900 bg-neutral-50 px-4 py-2 rounded-lg">
                      {userInfo.district || "Chưa cập nhật"}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      <FiMapPin className="inline w-4 h-4 mr-2" />
                      Phường/Xã
                    </label>
                    <p className="text-neutral-900 bg-neutral-50 px-4 py-2 rounded-lg">
                      {userInfo.ward || "Chưa cập nhật"}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "security" && (
                <div className="space-y-4">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <FiLock className="w-5 h-5 text-yellow-600 mr-3 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-yellow-900 mb-1">
                          Đổi mật khẩu
                        </h3>
                        <p className="text-sm text-yellow-700 mb-3">
                          Để thay đổi mật khẩu, vui lòng sử dụng chức năng "Quên mật khẩu" khi đăng nhập.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <FiSettings className="w-5 h-5 text-red-600 mr-3 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-red-900 mb-1">
                          Xóa tài khoản
                        </h3>
                        <p className="text-sm text-red-700 mb-3">
                          Hành động này không thể hoàn tác. Tất cả dữ liệu của bạn sẽ bị xóa vĩnh viễn.
                        </p>
                        <Button variant="secondary" size="sm" className="bg-red-600 hover:bg-red-700 text-white border-red-600">
                          Xóa tài khoản
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      </Container>
    </div>
  );
};

export default ProfilePage;
