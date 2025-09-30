import api from './api';

const AuthService = {
  /**
   * Đăng nhập
   * @param {string} email - Email hoặc username đăng nhập
   * @param {string} password - Mật khẩu
   * @returns {Promise} - Promise với kết quả trả về
   */
  login: (email, password) => {
    console.log('Attempting login for:', email);
    // Sử dụng endpoint chính xác và chỉ gửi các trường cần thiết
    return api.post('/auth/login', { email, password });
  },

  /**
   * Đăng ký
   * @param {Object} userData - Thông tin người dùng đăng ký
   * @returns {Promise} - Promise với kết quả trả về
   */
  register: (userData) => {
    return api.post('/auth/register', userData);
  },

  /**
   * Đăng xuất
   * @returns {void}
   */
  logout: () => {
    console.log('Logging out, removing tokens');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  /**
   * Lấy thông tin người dùng hiện tại
   * @returns {Promise} - Promise với kết quả trả về
   */
  getCurrentUser: () => {
    const token = localStorage.getItem('token');
    console.log('Getting current user with token:', token ? 'Token exists' : 'No token found');
    return api.get('/users/me');
  },

  /**
   * Lưu thông tin đăng nhập
   * @param {Object} data - Dữ liệu đăng nhập trả về từ server
   */
  saveAuth: (data) => {
    // Xóa token và user cũ trước khi lưu mới
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Lưu token
    if (data.token) {
      console.log('[AuthService] Saving token, length:', data.token.length);
      localStorage.setItem('token', data.token);
    } else if (data.accessToken) {
      console.log('[AuthService] Saving accessToken, length:', data.accessToken.length);
      localStorage.setItem('token', data.accessToken);
    } else {
      console.warn('[AuthService] No token provided to saveAuth');
    }
    
    // Lưu thông tin user
    if (data.user) {
      console.log('[AuthService] Saving user data');
      localStorage.setItem('user', JSON.stringify(data.user));
    } else {
      // Nếu không có trường user riêng, lưu toàn bộ response
      const userData = { ...data };
      // Xóa token từ object user để tránh lưu trùng
      delete userData.token;
      delete userData.accessToken;
      
      if (Object.keys(userData).length > 0) {
        console.log('[AuthService] Saving entire response as user data');
        localStorage.setItem('user', JSON.stringify(userData));
      } else {
        console.warn('[AuthService] No user data found in response');
      }
    }
    
    // Debug thông tin xác thực sau khi lưu
    setTimeout(() => {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      console.log('[AuthService] Verification after save:');
      console.log(' - Token in localStorage:', storedToken ? 'Present' : 'Missing');
      console.log(' - User in localStorage:', storedUser ? 'Present' : 'Missing');
    }, 100);
  },

  /**
   * Kiểm tra người dùng đã đăng nhập chưa
   * @returns {boolean} - true nếu đã đăng nhập
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  /**
   * Lấy thông tin người dùng từ localStorage
   * @returns {Object|null} - Thông tin người dùng hoặc null
   */
  getUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  /**
   * Kiểm tra người dùng có quyền không
   * @param {string|Array} role - Quyền cần kiểm tra
   * @returns {boolean} - true nếu có quyền
   */
  hasRole: (role) => {
    const user = AuthService.getUser();
    if (!user) return false;

    if (Array.isArray(role)) {
      return role.includes(user.role);
    }
    return user.role === role;
  },
};

export default AuthService;
