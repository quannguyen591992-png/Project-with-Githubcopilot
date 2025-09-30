import axios from 'axios';

// Xác định baseURL dựa trên môi trường
const getBaseUrl = () => {
  // Ưu tiên sử dụng biến môi trường
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  // Fallback cho môi trường production
  if (import.meta.env.PROD) {
    return '/api';
  }
  // Fallback cho môi trường development
  return '/api';
};

// Tạo instance của axios với cấu hình mặc định
const api = axios.create({
  baseURL: getBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Bật để gửi cookies với CORS requests
  timeout: 30000 // 30 seconds timeout
});

// Hàm để lấy giá trị cookie theo tên
function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
}

// Interceptor để xử lý gửi token với mỗi request
api.interceptors.request.use(
  (config) => {
    // Không thêm token cho các endpoint auth
    if (config.url && (config.url.includes('/auth/login') || config.url.includes('/auth/register'))) {
      console.log(`Skipping token for auth endpoint: ${config.url}`);
    } else {
      const token = localStorage.getItem('token');
      if (token) {
        // Đảm bảo token được gửi đúng định dạng
        config.headers.Authorization = `Bearer ${token}`;
        console.log(`API interceptor adding token to ${config.url} (length: ${token.length})`);
      } else {
        console.warn('No token found in localStorage for request:', config.url);
      }
    }
    
    // Thêm CSRF token từ cookie nếu có và là request thay đổi dữ liệu
    const csrfToken = getCookie('XSRF-TOKEN');
    if (csrfToken && ['post', 'put', 'delete', 'patch'].includes(config.method?.toLowerCase())) {
      config.headers['X-XSRF-TOKEN'] = csrfToken;
      console.log('Adding CSRF token to request:', config.url);
    }
    
    // Thêm header ngăn cache
    config.headers['Cache-Control'] = 'no-cache, no-store';
    
    return config;
  },
  (error) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Interceptor để xử lý response
api.interceptors.response.use(
  (response) => {
    console.log(`API Response from ${response.config.url}:`, response.status);
    return response;
  },
  (error) => {
    if (error.response) {
      // Server trả về response với status code nằm ngoài range 2xx
      console.error('API Error Response:', {
        url: error.config?.url,
        status: error.response.status,
        data: error.response.data,
        headers: error.response.headers
      });
      
      const { status } = error.response;
      
      // Xử lý lỗi 401 (Unauthorized)
      if (status === 401) {
        // Kiểm tra xem có đang ở trang login không
        const isLoginPage = window.location.pathname === '/login';
        const isCheckingAuth = error.config.url.includes('/users/me');
        
        // Nếu không phải trang login và không phải đang kiểm tra auth, thì đăng xuất
        if (!isLoginPage && !isCheckingAuth) {
          console.warn('Token expired or invalid. Logging out...');
          // Xóa token hết hạn
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          // Redirect về trang login
          window.location.href = '/login';
        } else if (isCheckingAuth) {
          // Nếu đang kiểm tra auth, chỉ xóa token mà không redirect
          console.warn('Auth check failed. Clearing auth data...');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
    } else if (error.request) {
      // Request đã được gửi nhưng không nhận được response
      console.error('API No Response Error:', {
        url: error.config?.url,
        request: error.request
      });
    } else {
      // Có lỗi khi thiết lập request
      console.error('API Request Setup Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

export default api;
