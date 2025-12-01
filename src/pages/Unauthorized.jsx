/**
 * Unauthorized Page
 *
 * Hiển thị khi user cố truy cập trang không có quyền
 */

import { useNavigate } from 'react-router-dom';
import { getUserRole, getRoleDisplayName } from '../utils/permissions';

export const Unauthorized = () => {
  const navigate = useNavigate();
  const userRole = getUserRole();
  const roleDisplay = getRoleDisplayName(userRole);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        {/* Icon */}
        <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-red-100">
          <svg
            className="h-12 w-12 text-red-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        {/* Content */}
        <div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Không có quyền truy cập
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Bạn không có quyền truy cập trang này.
          </p>
          {userRole && (
            <p className="mt-1 text-sm text-gray-500">
              Vai trò hiện tại: <span className="font-medium">{roleDisplay}</span>
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col space-y-3">
          <button
            onClick={() => navigate(-1)}
            className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            Quay lại
          </button>
          <button
            onClick={() => navigate('/')}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            Về trang chủ
          </button>
        </div>

        {/* Help text */}
        <p className="mt-4 text-xs text-gray-500">
          Nếu bạn cho rằng đây là lỗi, vui lòng liên hệ quản trị viên.
        </p>
      </div>
    </div>
  );
};

export default Unauthorized;
