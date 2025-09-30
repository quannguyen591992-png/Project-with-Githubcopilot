import React, { useState, useEffect } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { FiSearch, FiMenu, FiX, FiUser, FiLogOut, FiCalendar, FiMapPin, FiHome, FiFilm, FiBell, FiHeart, FiSettings, FiShield } from "react-icons/fi";

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get auth state from zustand store
  const { user, isAuthenticated, logout } = useAuthStore();
  
  // Handle scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  };

  const isActivePage = (path) => {
    return location.pathname === path;
  };

  const navigation = [
    { name: 'Trang chủ', href: '/', icon: FiHome },
    { name: 'Phim', href: '/search', icon: FiFilm },
    { name: 'Rạp Chiếu', href: '/cinemas', icon: FiMapPin },
    { name: 'Lịch Chiếu', href: '/calendar', icon: FiCalendar },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Professional Header with Glassmorphism */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-lg shadow-lg border-b border-white/20' 
          : 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200/50'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Enhanced Logo */}
            <Link 
              to="/" 
              className="flex items-center space-x-3 group"
              title="Trang chủ Cinema Online"
            >
              <div className="relative">
                {/* Logo Cinema với gradient đỏ và design mới */}
                <div className="w-12 h-12 bg-gradient-to-br from-red-600 via-red-500 to-red-700 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:shadow-red-500/50 overflow-hidden border border-red-400/20">
                  {/* Modern Cinema Logo Design */}
                  <div className="relative w-full h-full flex items-center justify-center">
                    {/* Background pattern */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="w-full h-1 bg-white absolute top-1"></div>
                      <div className="w-full h-1 bg-white absolute top-3"></div>
                      <div className="w-full h-1 bg-white absolute bottom-3"></div>
                      <div className="w-full h-1 bg-white absolute bottom-1"></div>
                    </div>
                    {/* Main icon */}
                    <svg 
                      viewBox="0 0 24 24" 
                      className="w-6 h-6 text-white relative z-10"
                      fill="currentColor"
                    >
                      {/* Movie camera icon */}
                      <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4zM7 17H5v-2h2v2zm0-4H5v-2h2v2zm4 4H9v-2h2v2zm0-4H9v-2h2v2zm4 4h-2v-2h2v2zm0-4h-2v-2h2v2zm4 4h-2v-2h2v2zm0-4h-2v-2h2v2z"/>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Cinema Online</h1>
                <p className="text-xs text-gray-500 font-medium tracking-wide">🎬 Premium Experience</p>
              </div>
            </Link>
            
            {/* Enhanced Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="nav-link group relative overflow-hidden text-gray-700 hover:text-white hover:bg-gradient-cinema flex items-center space-x-2 px-4 py-3 rounded-xl transition-all duration-300"
                  >
                    <Icon className="w-4 h-4 transition-all duration-300 group-hover:text-white" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                );
              })}
            </nav>
            
            {/* Enhanced Search Bar */}
            <form onSubmit={handleSearch} className="hidden lg:flex items-center max-w-md flex-1 mx-8">
              <div className="relative w-full group">
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-cinema-primary transition-colors duration-300" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm phim, diễn viên, đạo diễn..."
                  className="w-full pl-12 pr-4 py-3 bg-white/80 border border-gray-300/50 rounded-2xl text-gray-900 placeholder-gray-500 focus:border-cinema-primary focus:ring-2 focus:ring-cinema-primary/20 focus:outline-none transition-all duration-300 focus:bg-white backdrop-blur-sm"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </form>
            
            {/* Enhanced User Menu & Mobile Button */}
            <div className="flex items-center space-x-3">
              {/* Mobile Search Button */}
              <button className="lg:hidden p-3 text-gray-600 hover:text-cinema-primary hover:bg-cinema-primary/10 rounded-xl transition-all duration-300">
                <FiSearch className="w-5 h-5" />
              </button>
              
              {isAuthenticated ? (
                <div className="flex items-center space-x-3">
                  {/* Notification Bell */}
                  <button 
                    className="hidden md:block p-3 text-gray-600 hover:text-cinema-primary hover:bg-cinema-primary/10 rounded-xl transition-all duration-300 relative"
                    title="Thông báo (3 tin mới)"
                  >
                    <FiBell className="w-5 h-5" />
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-cinema-primary text-white text-xs rounded-full flex items-center justify-center font-bold animate-pulse">
                      3
                    </span>
                  </button>
                  
                  {/* User Menu Container */}
                  <div className="relative">
                    {/* User Avatar */}
                    <button
                      onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                      className="flex items-center space-x-2 p-2 rounded-xl hover:bg-gray-100/80 transition-all duration-300 group"
                      title="Menu tài khoản"
                    >
                      <div className="w-10 h-10 bg-gradient-cinema rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 relative">
                        <FiUser className="w-5 h-5 text-white" />
                        {/* Indicator khi user menu đang mở */}
                        {isUserMenuOpen && (
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div className="hidden md:block text-left">
                        <p className="text-sm font-semibold text-gray-900">{user?.username || 'User'}</p>
                        <p className="text-xs text-gray-500">Thành viên VIP</p>
                      </div>
                    </button>
                  
                  {/* Enhanced User Dropdown */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white/95 backdrop-blur-lg rounded-2xl shadow-cinema-lg border border-white/20 z-50 overflow-hidden animate-slide-down">
                      <div className="p-4 bg-gradient-cinema text-white">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                            <FiUser className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="font-semibold">{user?.username || 'User'}</p>
                            <p className="text-sm opacity-90">{user?.email || 'user@example.com'}</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-2">
                        <Link
                          to="/profile"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center space-x-3 w-full text-left p-3 text-gray-700 hover:bg-gray-100/80 rounded-xl transition-all duration-300"
                        >
                          <FiUser className="w-5 h-5" />
                          <span>Hồ sơ cá nhân</span>
                        </Link>
                        <Link
                          to="/favorites"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center space-x-3 w-full text-left p-3 text-gray-700 hover:bg-gray-100/80 rounded-xl transition-all duration-300"
                        >
                          <FiHeart className="w-5 h-5" />
                          <span>Phim yêu thích</span>
                        </Link>
                        <Link
                          to="/settings"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center space-x-3 w-full text-left p-3 text-gray-700 hover:bg-gray-100/80 rounded-xl transition-all duration-300"
                        >
                          <FiSettings className="w-5 h-5" />
                          <span>Cài đặt</span>
                        </Link>
                        {/* Admin Panel Link - Only show for ADMIN role */}
                        {user?.role === 'ADMIN' && (
                          <Link
                            to="/admin"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center space-x-3 w-full text-left p-3 text-orange-600 hover:bg-orange-50/80 rounded-xl transition-all duration-300"
                          >
                            <FiShield className="w-5 h-5" />
                            <span>Quản trị hệ thống</span>
                          </Link>
                        )}
                        <hr className="my-2 border-gray-200" />
                        <button
                          onClick={handleLogout}
                          className="flex items-center space-x-3 w-full text-left p-3 text-red-600 hover:bg-red-50/80 rounded-xl transition-all duration-300"
                        >
                          <FiLogOut className="w-5 h-5" />
                          <span>Đăng xuất</span>
                        </button>
                      </div>
                    </div>
                  )}
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link to="/login" className="btn-ghost hidden sm:inline-flex">
                    Đăng nhập
                  </Link>
                  <Link to="/register" className="btn-primary">
                    Đăng ký
                  </Link>
                </div>
              )}
              
              {/* Enhanced Mobile Menu Button */}
              <button
                onClick={toggleMenu}
                className="md:hidden p-3 text-gray-600 hover:text-cinema-primary hover:bg-cinema-primary/10 rounded-xl transition-all duration-300"
              >
                {isMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Enhanced Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200/50 animate-slide-down">
            <div className="container mx-auto px-4 py-6 space-y-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="mb-6">
                <div className="relative">
                  <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm phim..."
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl text-gray-900 placeholder-gray-500 focus:border-cinema-primary focus:ring-2 focus:ring-cinema-primary/20 focus:outline-none transition-all duration-300"
                  />
                </div>
              </form>
              
              {/* Mobile Navigation */}
              <nav className="space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center space-x-3 p-4 rounded-2xl transition-all duration-300 ${
                        isActivePage(item.href)
                          ? 'bg-gradient-cinema text-white shadow-lg'
                          : 'text-gray-700 hover:bg-gray-100/80'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
              
              {/* Mobile Auth Section */}
              {!isAuthenticated ? (
                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="btn-ghost block w-full text-center">
                    Đăng nhập
                  </Link>
                  <Link to="/register" onClick={() => setIsMenuOpen(false)} className="btn-primary block w-full text-center">
                    Đăng ký
                  </Link>
                </div>
              ) : (
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl mb-4">
                    <div className="w-12 h-12 bg-gradient-cinema rounded-xl flex items-center justify-center">
                      <FiUser className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{user?.username || 'User'}</p>
                      <p className="text-sm text-gray-500">Thành viên VIP</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-3 p-3 text-gray-600 hover:bg-gray-100/80 rounded-xl transition-all duration-300">
                      <FiUser className="w-5 h-5" />
                      <span>Hồ sơ</span>
                    </Link>
                    <Link to="/favorites" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-3 p-3 text-gray-600 hover:bg-gray-100/80 rounded-xl transition-all duration-300">
                      <FiHeart className="w-5 h-5" />
                      <span>Yêu thích</span>
                    </Link>
                    <button onClick={handleLogout} className="flex items-center space-x-3 w-full text-left p-3 text-red-600 hover:bg-red-50/80 rounded-xl transition-all duration-300">
                      <FiLogOut className="w-5 h-5" />
                      <span>Đăng xuất</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1">
        <Outlet />
      </main>
      
      {/* Professional Footer with Premium Design */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-cinema-primary/20 to-cinema-secondary/20"></div>
        </div>
        
        <div className="relative z-10">
          <div className="container mx-auto px-4 py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {/* Enhanced Brand Section */}
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-cinema rounded-2xl flex items-center justify-center shadow-glow-red">
                    <FiFilm className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-white">Cinema Online</h1>
                    <p className="text-cinema-secondary font-medium">Premium Experience</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-8 max-w-md leading-relaxed">
                  Trải nghiệm xem phim đỉnh cao với hệ thống đặt vé trực tuyến 
                  hiện đại, tiện lợi và an toàn nhất Việt Nam. Chúng tôi mang đến 
                  cho bạn những phút giây giải trí tuyệt vời nhất.
                </p>
                
                {/* Social Media with Professional Icons */}
                <div className="flex space-x-4">
                  <div className="group">
                    <div className="w-12 h-12 bg-gray-800/50 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-blue-600 cursor-pointer transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                      <span className="text-white font-bold text-lg">f</span>
                    </div>
                  </div>
                  <div className="group">
                    <div className="w-12 h-12 bg-gray-800/50 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-blue-400 cursor-pointer transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                      <span className="text-white font-bold text-lg">t</span>
                    </div>
                  </div>
                  <div className="group">
                    <div className="w-12 h-12 bg-gray-800/50 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 cursor-pointer transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                      <span className="text-white font-bold text-lg">i</span>
                    </div>
                  </div>
                  <div className="group">
                    <div className="w-12 h-12 bg-gray-800/50 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-red-600 cursor-pointer transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                      <span className="text-white font-bold text-lg">y</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Quick Links */}
              <div className="animate-slide-up" style={{animationDelay: '0.1s'}}>
                <h3 className="text-xl font-bold mb-6 text-cinema-secondary">Liên kết nhanh</h3>
                <ul className="space-y-3">
                  <li>
                    <Link to="/" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2 group">
                      <FiHome className="w-4 h-4 group-hover:text-cinema-secondary" />
                      <span>Trang chủ</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/search" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2 group">
                      <FiFilm className="w-4 h-4 group-hover:text-cinema-secondary" />
                      <span>Tìm phim</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/cinemas" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2 group">
                      <FiMapPin className="w-4 h-4 group-hover:text-cinema-secondary" />
                      <span>Rạp chiếu</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/calendar" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2 group">
                      <FiCalendar className="w-4 h-4 group-hover:text-cinema-secondary" />
                      <span>Lịch chiếu</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/support" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2 group">
                      <FiSettings className="w-4 h-4 group-hover:text-cinema-secondary" />
                      <span>Hỗ trợ</span>
                    </Link>
                  </li>
                </ul>
              </div>
              
              {/* Contact Information */}
              <div className="animate-slide-up" style={{animationDelay: '0.2s'}}>
                <h3 className="text-xl font-bold mb-6 text-cinema-secondary">Liên hệ</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300">
                    <div className="w-8 h-8 bg-gray-800/50 rounded-lg flex items-center justify-center">
                      <span className="text-sm">📧</span>
                    </div>
                    <span>info@cinemaonline.com</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300">
                    <div className="w-8 h-8 bg-gray-800/50 rounded-lg flex items-center justify-center">
                      <span className="text-sm">📞</span>
                    </div>
                    <span>(84) 123-456-789</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300">
                    <div className="w-8 h-8 bg-gray-800/50 rounded-lg flex items-center justify-center">
                      <span className="text-sm">📍</span>
                    </div>
                    <span>123 Đường ABC, Quận XYZ, TP.HCM</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300">
                    <div className="w-8 h-8 bg-gray-800/50 rounded-lg flex items-center justify-center">
                      <span className="text-sm">🕒</span>
                    </div>
                    <span>24/7 - Luôn phục vụ</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Footer Bottom */}
          <div className="border-t border-gray-700/50 bg-gray-900/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                <div className="flex items-center space-x-4">
                  <p className="text-gray-400 text-sm">
                    © 2025 Cinema Online. Bảo lưu mọi quyền.
                  </p>
                  <div className="hidden md:flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-400 text-xs font-medium">Hệ thống hoạt động bình thường</span>
                  </div>
                </div>
                <div className="flex flex-wrap justify-center md:justify-end space-x-6">
                  <Link to="/privacy" className="text-gray-400 hover:text-cinema-secondary text-sm transition-colors duration-300">
                    Chính sách bảo mật
                  </Link>
                  <Link to="/terms" className="text-gray-400 hover:text-cinema-secondary text-sm transition-colors duration-300">
                    Điều khoản sử dụng
                  </Link>
                  <Link to="/cookies" className="text-gray-400 hover:text-cinema-secondary text-sm transition-colors duration-300">
                    Chính sách Cookie
                  </Link>
                  <Link to="/help" className="text-gray-400 hover:text-cinema-secondary text-sm transition-colors duration-300">
                    Trợ giúp
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;