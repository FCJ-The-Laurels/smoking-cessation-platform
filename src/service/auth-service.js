import {
  CognitoUserPool,
  CognitoUser,
  AuthenticationDetails,
  CognitoUserAttribute,
} from 'amazon-cognito-identity-js';
import { cognitoConfig } from '../config/cognito.config.js';
import logger from '../utils/logger.js';

// Khởi tạo User Pool
const poolData = {
  UserPoolId: cognitoConfig.userPoolId,
  ClientId: cognitoConfig.userPoolWebClientId,
};
const userPool = new CognitoUserPool(poolData);

// Cookie Helper Functions
const CookieHelper = {
  /**
   * Set cookie với các tùy chọn bảo mật
   */
  setCookie(name, value, hours = 1) {
    const expires = new Date();
    expires.setTime(expires.getTime() + hours * 60 * 60 * 1000);
    
    const cookieOptions = [
      `${name}=${encodeURIComponent(value)}`,
      `expires=${expires.toUTCString()}`,
      'path=/',
      'SameSite=Strict', // Bảo vệ CSRF
      // 'Secure', // Chỉ bật khi dùng HTTPS trong production
    ];
    
    document.cookie = cookieOptions.join('; ');
  },

  /**
   * Lấy cookie theo tên
   */
  getCookie(name) {
    const nameEQ = name + '=';
    const cookies = document.cookie.split(';');
    
    for (const cookie of cookies) {
      const trimmedCookie = cookie.trim();
      if (trimmedCookie.startsWith(nameEQ)) {
        return decodeURIComponent(trimmedCookie.substring(nameEQ.length));
      }
    }
    return null;
  },

  /**
   * Xóa cookie
   */
  deleteCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Strict`;
  },

  /**
   * Kiểm tra cookie có tồn tại không
   */
  hasCookie(name) {
    return this.getCookie(name) !== null;
  }
};

class AuthService {
  /**
   * Đăng ký user mới với thông tin đầy đủ
   * @param {Object} params - Thông tin đăng ký
   * @param {string} params.email - Email
   * @param {string} params.password - Mật khẩu
   * @param {string} params.fullName - Họ và tên
   * @param {string} [params.phone] - Số điện thoại
   * @param {string} [params.dateOfBirth] - Ngày sinh
   * @param {string} [params.gender] - Giới tính (male/female/other)
   * @param {string} [params.address] - Địa chỉ
   */
  async signUp(params) {
    return new Promise((resolve, reject) => {
      const attributeList = [
        new CognitoUserAttribute({ Name: 'email', Value: params.email }),
        new CognitoUserAttribute({ Name: 'name', Value: params.fullName }),
      ];

      // Thêm các thuộc tính tùy chọn nếu có
      if (params.phone) {
        attributeList.push(
          new CognitoUserAttribute({ Name: 'phone_number', Value: params.phone })
        );
      }

      if (params.dateOfBirth) {
        attributeList.push(
          new CognitoUserAttribute({ Name: 'birthdate', Value: params.dateOfBirth })
        );
      }

      if (params.gender) {
        attributeList.push(
          new CognitoUserAttribute({ Name: 'gender', Value: params.gender })
        );
      }

      // Lưu địa chỉ vào Cognito address attribute (đã enable trong User Pool)
      if (params.address) {
        attributeList.push(
          new CognitoUserAttribute({ Name: 'address', Value: params.address })
        );
        console.log('📍 Địa chỉ đã thêm vào Cognito:', params.address);
      }

      userPool.signUp(
        params.email,
        params.password,
        attributeList,
        [],
        (err, result) => {
          if (err) {
            reject(this.normalizeError(err));
            return;
          }
          if (!result) {
            reject(new Error('Sign up failed - no result returned'));
            return;
          }
          resolve(result);
        }
      );
    });
  }

  /**
   * Xác nhận email bằng OTP code
   * @param {string} email - Email
   * @param {string} code - Mã OTP
   */
  async confirmSignUp(email, code) {
    return new Promise((resolve, reject) => {
      const cognitoUser = new CognitoUser({
        Username: email,
        Pool: userPool,
      });

      cognitoUser.confirmRegistration(code, true, (err, result) => {
        if (err) {
          reject(this.normalizeError(err));
          return;
        }
        resolve(result || 'SUCCESS');
      });
    });
  }

  /**
   * Đăng nhập
   * @param {string} email - Email
   * @param {string} password - Mật khẩu
   */
  async signIn(email, password) {
    return new Promise((resolve, reject) => {
      const authenticationDetails = new AuthenticationDetails({
        Username: email,
        Password: password,
      });

      const cognitoUser = new CognitoUser({
        Username: email,
        Pool: userPool,
      });

      cognitoUser.authenticateUser(authenticationDetails, {
        onSuccess: (session) => {
          const tokens = {
            idToken: session.getIdToken().getJwtToken(),
            accessToken: session.getAccessToken().getJwtToken(),
            refreshToken: session.getRefreshToken().getToken(),
          };

          // Lưu tokens vào cookies
          this.saveTokens(tokens);

          // Lấy user attributes ngay sau khi login thành công
          cognitoUser.getUserAttributes((err, attributes) => {
            if (err) {
              // Nếu không lấy được attributes, vẫn resolve với tokens
              logger.warning('AuthService', 'Could not fetch user attributes:', err);
              resolve({ tokens });
              return;
            }

            const attributesMap = {};
            attributes?.forEach((attr) => {
              attributesMap[attr.Name] = attr.Value;
            });

            resolve({ tokens, user: attributesMap });
          });
        },
        onFailure: (err) => {
          reject(this.normalizeError(err));
        },
        newPasswordRequired: (userAttributes) => {
          // Xử lý trường hợp yêu cầu đổi mật khẩu
          reject({
            code: 'NewPasswordRequired',
            message: 'Vui lòng đổi mật khẩu',
            userAttributes,
          });
        },
      });
    });
  }

  /**
   * Gửi lại mã xác nhận OTP
   * @param {string} email - Email
   */
  async resendConfirmationCode(email) {
    return new Promise((resolve, reject) => {
      const cognitoUser = new CognitoUser({
        Username: email,
        Pool: userPool,
      });

      cognitoUser.resendConfirmationCode((err, result) => {
        if (err) {
          reject(this.normalizeError(err));
          return;
        }
        resolve(result || 'CodeSent');
      });
    });
  }

  /**
   * Quên mật khẩu - Gửi code về email
   * @param {string} email - Email
   */
  async forgotPassword(email) {
    return new Promise((resolve, reject) => {
      const cognitoUser = new CognitoUser({
        Username: email,
        Pool: userPool,
      });

      cognitoUser.forgotPassword({
        onSuccess: (data) => resolve(data),
        onFailure: (err) => reject(this.normalizeError(err)),
      });
    });
  }

  /**
   * Reset mật khẩu với code
   * @param {string} email - Email
   * @param {string} code - Mã xác nhận
   * @param {string} newPassword - Mật khẩu mới
   */
  async confirmPassword(email, code, newPassword) {
    return new Promise((resolve, reject) => {
      const cognitoUser = new CognitoUser({
        Username: email,
        Pool: userPool,
      });

      cognitoUser.confirmPassword(code, newPassword, {
        onSuccess: () => resolve('Đặt lại mật khẩu thành công'),
        onFailure: (err) => reject(this.normalizeError(err)),
      });
    });
  }

  /**
   * Lấy current user
   */
  getCurrentUser() {
    return userPool.getCurrentUser();
  }

  /**
   * Lấy session hiện tại
   */
  async getSession() {
    return new Promise((resolve, reject) => {
      const currentUser = this.getCurrentUser();

      if (!currentUser) {
        reject(new Error('No current user'));
        return;
      }

      currentUser.getSession((err, session) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(session);
      });
    });
  }

  /**
   * Lấy thông tin user attributes
   */
  async getUserAttributes() {
    return new Promise((resolve, reject) => {
      const currentUser = this.getCurrentUser();

      if (!currentUser) {
        reject(new Error('Không tìm thấy người dùng hiện tại'));
        return;
      }

      currentUser.getUserAttributes((err, attributes) => {
        if (err) {
          reject(this.normalizeError(err));
          return;
        }

        const attributesMap = {};
        attributes?.forEach((attr) => {
          attributesMap[attr.Name] = attr.Value;
        });

        resolve(attributesMap);
      });
    });
  }

  /**
   * Refresh tokens
   */
  async refreshSession() {
    return new Promise((resolve, reject) => {
      const currentUser = this.getCurrentUser();

      if (!currentUser) {
        reject(new Error('No current user'));
        return;
      }

      currentUser.getSession((err, session) => {
        if (err) {
          reject(err);
          return;
        }

        const refreshToken = session.getRefreshToken();
        currentUser.refreshSession(refreshToken, (err, newSession) => {
          if (err) {
            reject(err);
            return;
          }

          const tokens = {
            idToken: newSession.getIdToken().getJwtToken(),
            accessToken: newSession.getAccessToken().getJwtToken(),
            refreshToken: newSession.getRefreshToken().getToken(),
          };

          this.saveTokens(tokens);
          resolve(tokens);
        });
      });
    });
  }

  /**
   * Đăng xuất
   */
  signOut() {
    const currentUser = this.getCurrentUser();
    if (currentUser) {
      currentUser.signOut();
    }
    this.clearTokens();
  }

  /**
   * Lưu tokens vào cookie (bảo mật hơn localStorage)
   * @private
   */
  saveTokens(tokens) {
    // Lưu tokens vào cookie với thời hạn 1 giờ
    CookieHelper.setCookie('idToken', tokens.idToken, 1);
    CookieHelper.setCookie('accessToken', tokens.accessToken, 1);
    CookieHelper.setCookie('refreshToken', tokens.refreshToken, 24); // Refresh token lưu lâu hơn
    CookieHelper.setCookie('tokenExpiry', String(Date.now() + 3600 * 1000), 1);

    // Debug log trong development
    logger.debug('AuthService', 'Tokens đã được lưu vào cookie');
  }

  /**
   * Lấy ID Token từ cookie
   */
  getIdToken() {
    return CookieHelper.getCookie('idToken');
  }

  /**
   * Lấy Access Token từ cookie
   */
  getAccessToken() {
    return CookieHelper.getCookie('accessToken');
  }

  /**
   * Kiểm tra token có hết hạn chưa
   */
  isTokenExpired() {
    const expiry = CookieHelper.getCookie('tokenExpiry');
    if (!expiry) return true;
    return Date.now() > parseInt(expiry);
  }

  /**
   * Kiểm tra user đã authenticated chưa
   */
  isAuthenticated() {
    return !!this.getIdToken() && !this.isTokenExpired();
  }

  /**
   * Xóa tokens từ cookie
   * @private
   */
  clearTokens() {
    CookieHelper.deleteCookie('idToken');
    CookieHelper.deleteCookie('accessToken');
    CookieHelper.deleteCookie('refreshToken');
    CookieHelper.deleteCookie('tokenExpiry');
    
    // Debug log trong development
    if (import.meta.env.VITE_DEBUG_MODE === 'true') {
      console.log('🍪 Tokens đã được xóa khỏi cookie');
    }
  }

  /**
   * Chuẩn hóa error messages từ Cognito sang tiếng Việt
   * @private
   */
  normalizeError(error) {
    const errorMap = {
      UserNotFoundException: 'Email hoặc mật khẩu không chính xác',
      NotAuthorizedException: 'Email hoặc mật khẩu không chính xác',
      InvalidPasswordException: 'Mật khẩu không đủ mạnh (cần ít nhất 6 ký tự, chữ hoa, chữ thường và số)',
      UsernameExistsException: 'Email này đã được đăng ký',
      CodeMismatchException: 'Mã OTP không chính xác',
      ExpiredCodeException: 'Mã OTP đã hết hạn',
      LimitExceededException: 'Vượt quá giới hạn thử, vui lòng thử lại sau',
      TooManyRequestsException: 'Quá nhiều yêu cầu, vui lòng thử lại sau',
      InvalidParameterException: 'Thông tin không hợp lệ',
      UserNotConfirmedException: 'Email chưa được xác thực. Vui lòng kiểm tra email',
    };

    return {
      code: error.code || error.name || 'UnknownError',
      message: errorMap[error.code] || error.message || 'Đã xảy ra lỗi',
      name: error.name || 'AuthError',
    };
  }
}

export default new AuthService();