import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import api from "../services/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get redirect URL from query params if it exists
  const searchParams = new URLSearchParams(location.search);
  const redirectTo = searchParams.get("redirect") || "/";

  // Get auth state and functions from zustand store
  const { isAuthenticated } = useAuthStore();

  // Check for success message from registration
  useEffect(() => {
    if (location.state?.successMessage) {
      setSuccessMessage(location.state.successMessage);
      if (location.state.email) {
        setEmail(location.state.email);
      }
    }
  }, [location]);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo);
    }
  }, [isAuthenticated, navigate, redirectTo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setLoginError("");
    setIsLoading(true);

    // Validate form
    if (!email || !password) {
      setLoginError("Email và mật khẩu không được để trống");
      setIsLoading(false);
      return;
    }

    try {
      const loginData = { 
        email: email,
        password: password 
      };
      
      const response = await api.post('/auth/login', loginData);
      
      // Save authentication data
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      } else if (response.data.accessToken) {
        localStorage.setItem('token', response.data.accessToken);
      }
      
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      } else {
        const userData = { ...response.data };
        delete userData.token;
        delete userData.accessToken;
        localStorage.setItem('user', JSON.stringify(userData));
      }
      
      // Update store state
      useAuthStore.setState({
        user: response.data.user || response.data,
        token: response.data.token || response.data.accessToken,
        isAuthenticated: true,
        isLoading: false,
        error: null
      });
      
      navigate(redirectTo);
    } catch (error) {
      console.error("Login failed:", error);
      
      if (error.response) {
        const { status, data } = error.response;
        
        if (status === 401) {
          setLoginError("Email hoặc mật khẩu không đúng");
        } else if (status === 400) {
          setLoginError(data.message || "Dữ liệu không hợp lệ");
        } else {
          setLoginError(data.message || "Đăng nhập thất bại");
        }
      } else if (error.request) {
        setLoginError("Không thể kết nối đến máy chủ. Vui lòng kiểm tra kết nối mạng.");
      } else {
        setLoginError("Đã có lỗi xảy ra. Vui lòng thử lại.");
      }
      
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-cinema opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-secondary opacity-10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-md w-full space-y-8">
        {/* Header Section */}
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-cinema rounded-2xl flex items-center justify-center mb-6 shadow-glow-red">
            <FiUser className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-2">
            Chào mừng trở lại
          </h2>
          <p className="text-gray-600">
            Đăng nhập để tiếp tục trải nghiệm điện ảnh tuyệt vời
          </p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 animate-slide-down">
            <div className="flex items-center">
              <FiCheckCircle className="w-5 h-5 text-green-600 mr-3" />
              <p className="text-green-800 font-medium">{successMessage}</p>
            </div>
          </div>
        )}

        {/* Login Form */}
        <form className="space-y-6 bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-cinema-lg border border-white/50" onSubmit={handleSubmit}>
          {/* Error Message */}
          {loginError && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 animate-slide-down">
              <div className="flex items-center">
                <FiAlertCircle className="w-5 h-5 text-red-600 mr-3" />
                <p className="text-red-800 font-medium">{loginError}</p>
              </div>
            </div>
          )}

          {/* Email Input */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-semibold text-gray-700">
              Email
            </label>
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-modern pl-12 pr-4 py-4 text-lg"
                placeholder="Nhập email của bạn"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-semibold text-gray-700">
              Mật khẩu
            </label>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-modern pl-12 pr-12 py-4 text-lg"
                placeholder="Nhập mật khẩu"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-300"
              >
                {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 text-cinema-primary focus:ring-cinema-primary border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 text-sm text-gray-700">
                Ghi nhớ đăng nhập
              </label>
            </div>

            <Link
              to="/forgot-password"
              className="text-sm text-cinema-primary hover:text-cinema-primary-dark transition-colors duration-300 font-medium"
            >
              Quên mật khẩu?
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full text-lg py-4 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="loading-spinner mr-3"></div>
                <span>Đang đăng nhập...</span>
              </div>
            ) : (
              <span>Đăng nhập</span>
            )}
          </button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500 font-medium">Hoặc đăng nhập với</span>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-all duration-300 hover:scale-105"
            >
              <img className="w-5 h-5 mr-2" src="https://developers.google.com/identity/images/g-logo.png" alt="Google" />
              Google
            </button>
            <button
              type="button"
              className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-all duration-300 hover:scale-105"
            >
              <img className="w-5 h-5 mr-2" src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" alt="Facebook" />
              Facebook
            </button>
          </div>
        </form>

        {/* Register Link */}
        <div className="text-center">
          <p className="text-gray-600">
            Chưa có tài khoản?{' '}
            <Link
              to="/register"
              className="font-semibold text-cinema-primary hover:text-cinema-primary-dark transition-colors duration-300"
            >
              Đăng ký ngay
            </Link>
          </p>
        </div>

        {/* Features */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/50">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
            Tại sao chọn Cinema Online?
          </h3>
          <div className="space-y-3">
            {[
              "Đặt vé nhanh chóng, tiện lợi 24/7",
              "Nhiều ưu đãi và khuyến mãi hấp dẫn",
              "Hệ thống rạp chiếu hiện đại nhất",
              "Bảo mật thông tin tuyệt đối"
            ].map((feature, index) => (
              <div key={index} className="flex items-center text-sm text-gray-700">
                <FiCheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;