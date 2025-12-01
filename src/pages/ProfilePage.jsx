import React, { useState, useEffect } from "react";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiSave,
  FiEdit2,
  FiX,
  FiUpload,
  FiImage,
} from "react-icons/fi";
import { Container, Button, Card } from "../components/ui/index.jsx";
import { useAuth } from "../contexts/AuthContext";
import { userService } from "../service/user.service";
import { uploadFile } from "../service/file-upload.service";

const ProfilePage = () => {
  const { user, refreshUser } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  // Profile data states
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    avatar: "",
    address: "",
  });

  const [editData, setEditData] = useState({});

  // Avatar upload states
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);

  // Fetch user data on mount
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setIsLoading(true);

        // Try to fetch user info from backend
        let infoData;
        try {
          console.log("🔍 Fetching user info...");
          infoData = await userService.getUserInfo();
          console.log("✅ User info fetched:", infoData);
        } catch (error) {
          console.log("❌ Error fetching user info:", error);

          // If user not found (404), create empty user record
          if (error.status === 404) {
            console.log("📝 User not found (404), creating new user record...");

            try {
              await userService.createEmptyUserInfo();
              console.log("✅ User record created successfully");

              // Fetch again after creation
              console.log("🔍 Fetching user info again...");
              infoData = await userService.getUserInfo();
              console.log("✅ User info fetched after creation:", infoData);
            } catch (createError) {
              console.error("❌ Error creating user:", createError);
              throw createError;
            }
          } else {
            // Other errors, throw to outer catch
            throw error;
          }
        }

        if (infoData) {
          // Map backend fields to frontend fields
          const mappedProfile = {
            name: infoData.fullName || user?.name || "",
            email: user?.email || "",
            phone: infoData.phoneNumber || "",
            avatar: infoData.avatarUrl || "",
            address: infoData.address || "",
          };

          console.log("📝 Mapped profile:", mappedProfile);
          setProfile(mappedProfile);
          setEditData(mappedProfile);
        }
      } catch (error) {
        console.error("💥 Fatal error in fetchUserData:", error);
        // Set default values from auth user if API fails
        if (user) {
          const defaultProfile = {
            name: user.name || "",
            email: user.email || "",
            phone: "",
            avatar: "",
            address: "",
          };
          console.log("⚠️ Using default profile from auth:", defaultProfile);
          setProfile(defaultProfile);
          setEditData(defaultProfile);
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      fetchUserData();
    }
  }, [user]);

  // Handle profile update
  const handleSave = async () => {
    try {
      setIsLoading(true);

      // Map frontend fields to backend fields
      const updateData = {
        fullName: editData.name,
        phoneNumber: editData.phone,
        avatarUrl: editData.avatar,
        address: editData.address || "",
      };

      console.log("📤 Updating profile:", updateData);
      const response = await userService.updateProfile(updateData);
      console.log("✅ Profile updated:", response);

      if (response) {
        // Map backend response back to frontend fields
        setProfile({
          name: response.fullName,
          email: profile.email, // Email doesn't change
          phone: response.phoneNumber,
          avatar: response.avatarUrl,
          address: response.address,
        });
        await refreshUser();
        setIsEditing(false);
        alert("✅ Cập nhật thông tin thành công!");
      }
    } catch (error) {
      console.error("❌ Error updating profile:", error);
      alert("❌ Có lỗi xảy ra khi cập nhật hồ sơ: " + error.message);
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

  // Handle avatar file selection
  const handleAvatarSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Vui lòng chọn file hình ảnh (JPG, PNG, GIF, WebP)');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Kích thước file phải nhỏ hơn 5MB');
      return;
    }

    try {
      setUploadingAvatar(true);

      // Create preview
      const previewUrl = URL.createObjectURL(file);
      setAvatarPreview(previewUrl);

      // Upload to S3 via Lambda
      const result = await uploadFile(file, {
        maxSize: 5 * 1024 * 1024,
        allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
        onProgress: (percent) => {
          console.log(`Upload progress: ${percent}%`);
        },
      });

      if (result.success) {
        // Update edit data with new avatar URL
        setEditData({ ...editData, avatar: result.publicUrl });
        console.log('✅ Avatar uploaded:', result.publicUrl);
      }
    } catch (error) {
      console.error('❌ Error uploading avatar:', error);
      alert('Lỗi khi upload ảnh: ' + error.message);
      setAvatarPreview(null);
    } finally {
      setUploadingAvatar(false);
    }
  };

  // Clear avatar preview when cancel editing
  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditData(profile);
    setAvatarPreview(null);
  };

  if (isLoading && !profile.name && !profile.email) {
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
        <div className="max-w-4xl mx-auto">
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
                  {avatarPreview || editData.avatar || profile.avatar ? (
                    <img
                      src={avatarPreview || editData.avatar || profile.avatar}
                      alt={profile.name}
                      className="w-32 h-32 rounded-full object-cover ring-4 ring-forest-100"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-forest-500 to-forest-700 flex items-center justify-center text-white font-bold text-4xl ring-4 ring-forest-100">
                      {getUserInitials()}
                    </div>
                  )}

                  {/* Upload button when editing */}
                  {isEditing && (
                    <label
                      htmlFor="avatar-upload"
                      className="absolute bottom-0 right-0 bg-forest-600 hover:bg-forest-700 text-white p-2 rounded-full cursor-pointer shadow-lg transition-all duration-200 hover:scale-110"
                      title="Upload ảnh đại diện"
                    >
                      {uploadingAvatar ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <FiImage className="w-5 h-5" />
                      )}
                      <input
                        id="avatar-upload"
                        type="file"
                        accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                        onChange={handleAvatarSelect}
                        disabled={uploadingAvatar}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-2xl font-bold text-neutral-900 mb-1">
                    {profile.name || user?.name || "Người dùng"}
                  </h2>
                  <p className="text-neutral-600 mb-2">
                    {profile.email || user?.email}
                  </p>

                  {isEditing && (
                    <p className="text-sm text-neutral-500 mb-4 flex items-center gap-2">
                      <FiUpload className="w-4 h-4" />
                      Click vào biểu tượng camera để upload ảnh đại diện
                    </p>
                  )}

                  {!isEditing && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setIsEditing(true);
                        setEditData(profile);
                      }}
                      className="mt-4"
                    >
                      <FiEdit2 className="w-4 h-4 mr-2" />
                      Chỉnh sửa hồ sơ
                    </Button>
                  )}
                </div>
              </div>

              {/* Profile Info */}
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
                      placeholder="Nhập họ và tên"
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
                      placeholder="+84987654321"
                    />
                  ) : (
                    <p className="text-neutral-900 bg-neutral-50 px-4 py-2 rounded-lg">
                      {profile.phone || "Chưa cập nhật"}
                    </p>
                  )}
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Địa chỉ
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.address || ""}
                      onChange={(e) =>
                        setEditData({ ...editData, address: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                      placeholder="Nhập địa chỉ"
                    />
                  ) : (
                    <p className="text-neutral-900 bg-neutral-50 px-4 py-2 rounded-lg">
                      {profile.address || "Chưa cập nhật"}
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                {isEditing && (
                  <div className="flex gap-3 pt-4">
                    <Button
                      variant="primary"
                      onClick={handleSave}
                      disabled={isLoading || uploadingAvatar}
                    >
                      <FiSave className="w-4 h-4 mr-2" />
                      {isLoading ? "Đang lưu..." : uploadingAvatar ? "Đang upload..." : "Lưu thay đổi"}
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={handleCancelEdit}
                      disabled={isLoading || uploadingAvatar}
                    >
                      <FiX className="w-4 h-4 mr-2" />
                      Hủy
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
};

export default ProfilePage;
