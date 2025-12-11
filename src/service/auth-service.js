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
      'SameSite=Lax', // Changed from Strict to Lax for better compatibility
    ];

    // Add Secure flag in production (HTTPS)
    if (window.location.protocol === 'https:') {
      cookieOptions.push('Secure');
    }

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
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Lax`;
  },

  /**
   * Kiểm tra cookie có tồn tại không
   */
  hasCookie(name) {
    return this.getCookie(name) !== null;
  }
};

class AuthService {
  // Lưu cognitoUser instance để xử lý NEW_PASSWORD_REQUIRED challenge
  pendingCognitoUser = null;
  pendingUserAttributes = null;

  /**
   * Đăng ký user mới (CHỈ EMAIL + PASSWORD)
   * Flow:
   * 1. User nhập email + password
   * 2. Cognito tạo user (unconfirmed) và gửi OTP
   * 3. User nhập OTP → confirmSignUp()
   * 4. Sau khi confirm → Frontend auto-login
   * 5. Frontend hiện form nhập thông tin → Gọi User Service
   *
   * @param {Object} params
   * @param {string} params.email - Email
   * @param {string} params.password - Mật khẩu
   */
  async signUp(params) {
    return new Promise((resolve, reject) => {
      // CHỈ GỬI EMAIL VÀO COGNITO
      const attributeList = [
        new CognitoUserAttribute({ Name: 'email', Value: params.email }),
      ];

      logger.log('🔐 Đăng ký Cognito với:', params.email);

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

          logger.log('✅ OTP đã gửi vào email. Chờ confirm...');
          resolve(result);
        }
      );
    });
  }

  /**
   * Xác nhận email bằng OTP code
   * Sau khi confirm thành công, frontend cần:
   * 1. Auto-login user
   * 2. Hiện form nhập thông tin (name, phone, address)
   * 3. Gọi userService.createUserInfo() để tạo user info record
   *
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

        logger.log('✅ Email confirmed thành công!');
        logger.log('📝 Tiếp theo: Login và nhập thông tin user');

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
          console.log('[AuthService] Login successful, session:', session);
          const tokens = {
            idToken: session.getIdToken().getJwtToken(),
            accessToken: session.getAccessToken().getJwtToken(),
            refreshToken: session.getRefreshToken().getToken(),
          };

          // Lưu tokens vào cookies
          this.saveTokens(tokens);
          console.log('[AuthService] Tokens saved to cookies');

          // Kiểm tra currentUser sau khi login
          const checkUser = this.getCurrentUser();
          console.log('[AuthService] Current user after login:', checkUser?.getUsername());

          // Lấy user attributes ngay sau khi login thành công
          cognitoUser.getUserAttributes((err, attributes) => {
            if (err) {
              // Nếu không lấy được attributes, vẫn resolve với tokens
              logger.warning('AuthService', 'Could not fetch user attributes:', err);
              console.warn('[AuthService] Could not fetch user attributes:', err);
              resolve({ tokens });
              return;
            }

            const attributesMap = {};
            attributes?.forEach((attr) => {
              attributesMap[attr.Name] = attr.Value;
            });

            console.log('[AuthService] User attributes fetched:', attributesMap.email);
            resolve({ tokens, user: attributesMap });
          });
        },
        onFailure: (err) => {
          reject(this.normalizeError(err));
        },
        newPasswordRequired: (userAttributes, requiredAttributes) => {
          // Lưu cognitoUser instance và attributes để dùng cho completeNewPasswordChallenge
          this.pendingCognitoUser = cognitoUser;
          this.pendingUserAttributes = userAttributes;

          // Reject với error đặc biệt để frontend xử lý
          reject({
            code: 'NewPasswordRequired',
            message: 'Đây là lần đăng nhập đầu tiên. Vui lòng đặt mật khẩu mới.',
            userAttributes,
            requiredAttributes,
          });
        },
      });
    });
  }

  /**
   * Hoàn tất việc đổi password cho user mới (NEW_PASSWORD_REQUIRED challenge)
   * Gọi sau khi signIn trả về error NewPasswordRequired
   * @param {string} newPassword - Mật khẩu mới
   * @param {Object} additionalAttributes - Các attributes bổ sung (optional)
   */
  async completeNewPasswordChallenge(newPassword, additionalAttributes = {}) {
    return new Promise((resolve, reject) => {
      if (!this.pendingCognitoUser) {
        reject(new Error('Không có challenge đang chờ xử lý. Vui lòng đăng nhập lại.'));
        return;
      }

      // Xóa các attributes read-only và email trước khi gửi
      // Email không được phép thay đổi trong completeNewPasswordChallenge
      const attributesToDelete = ['email', 'email_verified', 'phone_number_verified', 'sub'];

      const cleanedAttributes = { ...this.pendingUserAttributes };
      attributesToDelete.forEach(attr => {
        delete cleanedAttributes[attr];
      });

      console.log('[AuthService] Cleaned attributes for new password:', cleanedAttributes);

      // Merge attributes
      const finalAttributes = {
        ...cleanedAttributes,
        ...additionalAttributes,
      };

      this.pendingCognitoUser.completeNewPasswordChallenge(
        newPassword,
        finalAttributes,
        {
          onSuccess: (session) => {
            const tokens = {
              idToken: session.getIdToken().getJwtToken(),
              accessToken: session.getAccessToken().getJwtToken(),
              refreshToken: session.getRefreshToken().getToken(),
            };

            // Lưu tokens vào cookies
            this.saveTokens(tokens);

            // Lấy user attributes
            this.pendingCognitoUser.getUserAttributes((err, attributes) => {
              // Clear pending user
              this.pendingCognitoUser = null;
              this.pendingUserAttributes = null;

              if (err) {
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
            // KHÔNG clear pending user khi error để user có thể retry
            // CHỈ clear khi user logout hoặc thành công
            console.error('[AuthService] Complete new password failed:', err);
            const normalizedError = this.normalizeError(err);

            // Thêm message rõ ràng hơn cho password requirements
            if (normalizedError.code === 'InvalidPasswordException' ||
                normalizedError.code === 'InvalidParameterException') {
              normalizedError.message = 'Mật khẩu không đủ mạnh. Yêu cầu: ít nhất 8 ký tự, có chữ hoa, chữ thường, số và ký tự đặc biệt.';
            }

            reject(normalizedError);
          },
        }
      );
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
          // Xử lý lỗi riêng cho resend code với message phù hợp
          reject(this.normalizeResendCodeError(err));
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
    const user = userPool.getCurrentUser();
    console.log('[AuthService] getCurrentUser called, result:', user?.getUsername() || 'null');
    return user;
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

    // Clear pending challenge
    this.pendingCognitoUser = null;
    this.pendingUserAttributes = null;
    console.log('[AuthService] Signed out and cleared pending challenge');
  }

  /**
   * Lưu tokens vào cookie (bảo mật hơn localStorage)
   * @private
   */
  saveTokens(tokens) {
    // Lưu tokens vào cookie với thời hạn dài hơn để tránh mất khi reload
    // JWT tokens tự có expiry bên trong, cookie expiry chỉ là container
    CookieHelper.setCookie('idToken', tokens.idToken, 24); // 24 giờ
    CookieHelper.setCookie('accessToken', tokens.accessToken, 24); // 24 giờ
    CookieHelper.setCookie('refreshToken', tokens.refreshToken, 30 * 24); // 30 ngày
    // Token expiry: thời điểm token thực sự hết hạn (1 giờ từ bây giờ)
    CookieHelper.setCookie('tokenExpiry', String(Date.now() + 3600 * 1000), 24);

    // Debug log trong development
    logger.debug('AuthService', 'Tokens đã được lưu vào cookie');
  }

  /**
   * Lưu user info vào cookie, mặc định 30 ngày (theo refresh token)
   * @param {Object} userInfo
   * @param {number} hours - thời gian sống cookie (giờ)
   */
  saveUserInfoCache(userInfo, hours = 30 * 24) {
    try {
      CookieHelper.setCookie('user_info', JSON.stringify(userInfo), hours);
    } catch (error) {
      logger.warning('AuthService', 'Không lưu được user_info vào cookie', error);
    }
  }

  /**
   * Xóa cache user info
   */
  clearUserInfoCache() {
    CookieHelper.deleteCookie('user_info');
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
   * Kiểm tra token sắp hết hạn (còn < 5 phút)
   */
  isTokenExpiringSoon() {
    const expiry = CookieHelper.getCookie('tokenExpiry');
    if (!expiry) return true;
    const fiveMinutes = 5 * 60 * 1000;
    return Date.now() > (parseInt(expiry) - fiveMinutes);
  }

  /**
   * Kiểm tra user đã authenticated chưa
   */
  isAuthenticated() {
    return !!this.getIdToken() && !this.isTokenExpired();
  }

  /**
   * Tự động refresh token nếu cần
   * Gọi method này trước khi gọi API để ensure token còn valid
   * @returns {Promise<boolean>} true nếu token còn valid hoặc đã refresh thành công
   */
  async ensureValidToken() {
    try {
      // Nếu token chưa hết hạn và không sắp hết hạn, không cần làm gì
      if (!this.isTokenExpired() && !this.isTokenExpiringSoon()) {
        console.log('[AuthService] Token is valid, no refresh needed');
        return true;
      }

      // Kiểm tra xem có currentUser không (cần cho refresh)
      const currentUser = this.getCurrentUser();
      if (!currentUser) {
        console.log('[AuthService] No current user, cannot refresh token');
        // Nếu token đã hết hạn và không có currentUser, signOut
        if (this.isTokenExpired()) {
          console.log('[AuthService] Token expired and no current user, signing out');
          this.signOut();
          return false;
        }
        // Token chưa hết hạn nhưng sắp hết, vẫn còn dùng được
        console.log('[AuthService] Token expiring soon but still valid');
        return true;
      }

      // Nếu token đã hết hạn hoặc sắp hết hạn, thử refresh
      console.log('[AuthService] Token expired or expiring soon, refreshing...');
      logger.debug('AuthService', 'Token expired or expiring soon, refreshing...');
      await this.refreshSession();
      logger.success('AuthService', 'Token refreshed successfully');
      console.log('[AuthService] Token refreshed successfully');
      return true;
    } catch (error) {
      logger.fail('AuthService', 'Failed to refresh token:', error);
      console.error('[AuthService] Failed to refresh token:', error);
      // Nếu refresh thất bại, logout user
      this.signOut();
      return false;
    }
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
    this.clearUserInfoCache();
    
    // Debug log trong development
    if (import.meta.env.VITE_DEBUG_MODE === 'true') {
      console.log('🍪 Tokens đã được xóa khỏi cookie');
    }
  }

  /**
   * Chuẩn hóa error messages cho resend confirmation code
   * @private
   */
  normalizeResendCodeError(error) {
    const errorMap = {
      UserNotFoundException: 'Email không tồn tại trong hệ thống',
      NotAuthorizedException: 'Không thể gửi lại mã. Email có thể đã được xác thực hoặc không có quyền thực hiện',
      LimitExceededException: 'Vượt quá giới hạn gửi mã. Vui lòng đợi vài phút rồi thử lại',
      TooManyRequestsException: 'Quá nhiều yêu cầu. Vui lòng đợi vài phút rồi thử lại',
      InvalidParameterException: 'Email không hợp lệ',
      UserNotConfirmedException: 'Email chưa được xác thực. Vui lòng kiểm tra email để lấy mã',
    };

    return {
      code: error.code || error.name || 'UnknownError',
      message: errorMap[error.code] || error.message || 'Không thể gửi lại mã xác nhận',
      name: error.name || 'ResendCodeError',
    };
  }

  /**
   * Chuẩn hóa error messages từ Cognito sang tiếng Việt
   * @private
   */
  normalizeError(error) {
    const errorMap = {
      UserNotFoundException: 'Email hoặc mật khẩu không chính xác',
      NotAuthorizedException: 'Mật khẩu không chính xác hoặc không đủ mạnh. Yêu cầu: ít nhất 8 ký tự, có chữ hoa, chữ thường, số và ký tự đặc biệt (@$!%*?&)',
      InvalidPasswordException: 'Mật khẩu không đủ mạnh. Yêu cầu: ít nhất 8 ký tự, có chữ hoa, chữ thường, số và ký tự đặc biệt (@$!%*?&)',
      UsernameExistsException: 'Email này đã được đăng ký',
      CodeMismatchException: 'Mã OTP không chính xác',
      ExpiredCodeException: 'Mã OTP đã hết hạn',
      LimitExceededException: 'Vượt quá giới hạn thử, vui lòng thử lại sau',
      TooManyRequestsException: 'Quá nhiều yêu cầu, vui lòng thử lại sau',
      InvalidParameterException: 'Mật khẩu không hợp lệ. Yêu cầu: ít nhất 8 ký tự, có chữ hoa, chữ thường, số và ký tự đặc biệt',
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