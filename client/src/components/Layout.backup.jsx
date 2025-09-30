import React, { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  
  // Get auth state from zustand store
  const { user, isAuthenticated, logout } = useAuthStore();
  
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
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-red-700 text-white shadow-md relative z-[1000]" style={{ overflow: 'visible' }}>
        <div className="container mx-auto px-4 py-3 flex flex-wrap items-center justify-between">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold">Cinema Booking Online</span>
          </Link>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-white hover:text-white hover:bg-red-600 focus:outline-none"
            onClick={toggleMenu}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:w-auto w-full">
            <nav className="flex flex-col md:flex-row md:ml-auto">
              <Link to="/" className="px-3 py-2 rounded text-white hover:bg-red-600">Trang chủ</Link>
              <Link to="/search" className="px-3 py-2 rounded text-white hover:bg-red-600">Tìm Phim</Link>
              <Link to="/cinemas" className="px-3 py-2 rounded text-white hover:bg-red-600">Rạp Chiếu</Link>
              <Link to="/calendar" className="px-3 py-2 rounded text-white hover:bg-red-600">Lịch Chiếu</Link>
              {!isAuthenticated ? (
                <>
                  <Link to="/login" className="px-3 py-2 rounded text-white hover:bg-red-600">Đăng Nhập</Link>
                  <Link to="/register" className="px-3 py-2 rounded text-white hover:bg-red-600">Đăng Ký</Link>
                </>
              ) : (
                <div className="relative group">
                  <button className="px-3 py-2 rounded text-white hover:bg-red-600 flex items-center">
                    {user?.name || 'Tài Khoản'}
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="absolute hidden group-hover:block bg-white shadow-lg mt-1 py-2 rounded-md z-[1100] w-48 right-0" 
                       style={{ pointerEvents: 'auto' }}>
                    <Link to="/profile" className="block px-4 py-2 text-gray-800 hover:bg-gray-200">Hồ sơ của tôi</Link>
                    <Link to="/bookings" className="block px-4 py-2 text-gray-800 hover:bg-gray-200">Đặt vé của tôi</Link>
                    <Link to="/favorites" className="block px-4 py-2 text-gray-800 hover:bg-gray-200">Phim yêu thích</Link>
                    <Link to="/watchlist" className="block px-4 py-2 text-gray-800 hover:bg-gray-200">Danh sách theo dõi</Link>
                    <Link to="/credit-card" className="block px-4 py-2 text-gray-800 hover:bg-gray-200">Liên kết thẻ tín dụng</Link>
                    {user?.role === 'ADMIN' && (
                      <Link to="/admin" className="block px-4 py-2 text-gray-800 hover:bg-gray-200">Quản trị viên</Link>
                    )}
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-200">Đăng xuất</button>
                  </div>
                </div>
              )}
            </nav>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-red-800`}>
          <nav className="flex flex-col">
            <Link to="/" className="px-4 py-2 text-white hover:bg-red-600" onClick={() => setIsMenuOpen(false)}>Trang chủ</Link>
            <Link to="/search" className="px-4 py-2 text-white hover:bg-red-600" onClick={() => setIsMenuOpen(false)}>Tìm Phim</Link>
            <Link to="/cinemas" className="px-4 py-2 text-white hover:bg-red-600" onClick={() => setIsMenuOpen(false)}>Rạp Chiếu</Link>
            <Link to="/calendar" className="px-4 py-2 text-white hover:bg-red-600" onClick={() => setIsMenuOpen(false)}>Lịch Chiếu</Link>
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="px-4 py-2 text-white hover:bg-red-600" onClick={() => setIsMenuOpen(false)}>Đăng Nhập</Link>
                <Link to="/register" className="px-4 py-2 text-white hover:bg-red-600" onClick={() => setIsMenuOpen(false)}>Đăng Ký</Link>
              </>
            ) : (
              <>
                <Link to="/profile" className="px-4 py-2 text-white hover:bg-red-600" onClick={() => setIsMenuOpen(false)}>Hồ sơ của tôi</Link>
                <Link to="/bookings" className="px-4 py-2 text-white hover:bg-red-600" onClick={() => setIsMenuOpen(false)}>Đặt vé của tôi</Link>
                <Link to="/favorites" className="px-4 py-2 text-white hover:bg-red-600" onClick={() => setIsMenuOpen(false)}>Phim yêu thích</Link>
                <Link to="/watchlist" className="px-4 py-2 text-white hover:bg-red-600" onClick={() => setIsMenuOpen(false)}>Danh sách theo dõi</Link>
                <Link to="/credit-card" className="px-4 py-2 text-white hover:bg-red-600" onClick={() => setIsMenuOpen(false)}>Liên kết thẻ tín dụng</Link>
                {user?.role === 'ADMIN' && (
                  <Link to="/admin" className="px-4 py-2 text-white hover:bg-red-600" onClick={() => setIsMenuOpen(false)}>Quản trị viên</Link>
                )}
                <button 
                  onClick={() => { handleLogout(); setIsMenuOpen(false); }} 
                  className="px-4 py-2 text-white hover:bg-red-600 text-left w-full"
                >
                  Đăng xuất
                </button>
              </>
            )}
          </nav>
        </div>
        
        {/* Search Bar */}
        <div className="bg-red-800 py-2">
          <div className="container mx-auto px-4">
            <form onSubmit={handleSearch} className="flex">
              <input
                type="text"
                placeholder="Tìm kiếm phim..."
                className="flex-grow px-4 py-2 rounded-l focus:outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                type="submit" 
                className="bg-yellow-500 text-white px-6 py-2 rounded-r hover:bg-yellow-600 focus:outline-none"
              >
                Tìm
              </button>
            </form>
          </div>
        </div>
      </header>
      
      {/* Main content */}
      <main className="flex-1 container mx-auto p-4">
        <Outlet />
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-xl font-bold mb-4">Cinema Booking Online</h3>
              <p className="text-gray-400">Đặt vé xem phim trực tuyến dễ dàng và tiện lợi</p>
            </div>
            <div className="mb-6 md:mb-0">
              <h4 className="text-lg font-semibold mb-3">Liên kết</h4>
              <ul>
                <li><Link to="/" className="text-gray-400 hover:text-white">Trang chủ</Link></li>
                <li><Link to="/search" className="text-gray-400 hover:text-white">Tìm phim</Link></li>
                <li><Link to="/cinemas" className="text-gray-400 hover:text-white">Rạp chiếu</Link></li>
                <li><Link to="/calendar" className="text-gray-400 hover:text-white">Lịch chiếu</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3">Liên hệ</h4>
              <p className="text-gray-400">Email: info@cinemaonline.com</p>
              <p className="text-gray-400">Số điện thoại: (84) 123-456-789</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 pt-6 text-center">
            <p>&copy; 2025 Cinema Booking Online. Bảo lưu mọi quyền.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
