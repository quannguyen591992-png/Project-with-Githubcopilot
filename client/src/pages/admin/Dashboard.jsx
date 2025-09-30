import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { FaFilm, FaTheaterMasks, FaTicketAlt, FaCalendarAlt, FaImage, FaStar, FaUsers } from "react-icons/fa";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalMovies: 0,
    totalCinemas: 0,
    totalScreens: 0,
    totalShowtimes: 0,
    totalBanners: 0,
    totalReviews: 0,
    totalUsers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Trong môi trường thực tế, sẽ gọi API để lấy thông tin thống kê
    // Ở đây chúng ta chỉ giả lập dữ liệu
    setTimeout(() => {
      setStats({
        totalMovies: 48,
        totalCinemas: 12,
        totalScreens: 35,
        totalShowtimes: 128,
        totalBanners: 5,
        totalReviews: 256,
        totalUsers: 1234
      });
      setLoading(false);
    }, 1000);
  }, []);

  const StatCard = ({ icon, title, value, linkTo, color }) => (
    <Link to={linkTo} className="block">
      <div className={`bg-white rounded-lg shadow-md p-6 transition-all duration-300 hover:shadow-lg hover:scale-105 border-l-4 ${color}`}>
        <div className="flex items-center">
          <div className={`p-3 rounded-full mr-4 ${color.replace('border', 'bg').replace('-500', '-100')} ${color.replace('border', 'text')}`}>
            {icon}
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <p className="text-2xl font-bold">{loading ? "-" : value}</p>
          </div>
        </div>
      </div>
    </Link>
  );

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-6">Thống kê hệ thống</h2>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <StatCard 
            icon={<FaFilm className="text-xl" />} 
            title="Tổng số phim" 
            value={stats.totalMovies} 
            linkTo="/admin/movies"
            color="border-blue-500"
          />
          
          <StatCard 
            icon={<FaTheaterMasks className="text-xl" />} 
            title="Rạp chiếu phim" 
            value={stats.totalCinemas} 
            linkTo="/admin/cinemas"
            color="border-green-500"
          />
          
          <StatCard 
            icon={<FaTicketAlt className="text-xl" />} 
            title="Phòng chiếu" 
            value={stats.totalScreens} 
            linkTo="/admin/screens"
            color="border-purple-500"
          />
          
          <StatCard 
            icon={<FaCalendarAlt className="text-xl" />} 
            title="Lịch chiếu" 
            value={stats.totalShowtimes} 
            linkTo="/admin/showtimes"
            color="border-yellow-500"
          />
          
          <StatCard 
            icon={<FaImage className="text-xl" />} 
            title="Banner" 
            value={stats.totalBanners} 
            linkTo="/admin/banners"
            color="border-red-500"
          />
          
          <StatCard 
            icon={<FaStar className="text-xl" />} 
            title="Đánh giá" 
            value={stats.totalReviews} 
            linkTo="/admin/reviews"
            color="border-orange-500"
          />
          
          <StatCard 
            icon={<FaUsers className="text-xl" />} 
            title="Người dùng" 
            value={stats.totalUsers} 
            linkTo="/admin/users"
            color="border-indigo-500"
          />
        </div>
      )}
      
      <div className="mt-12">
        <h3 className="text-xl font-bold mb-4">Công cụ quản lý nhanh</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h4 className="font-bold mb-3">Quản lý phim</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/admin/movies" className="text-blue-600 hover:underline">Danh sách phim</Link>
              </li>
              <li>
                <Link to="/admin/genres" className="text-blue-600 hover:underline">Thể loại phim</Link>
              </li>
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h4 className="font-bold mb-3">Quản lý rạp và lịch chiếu</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/admin/cinemas" className="text-blue-600 hover:underline">Rạp chiếu phim</Link>
              </li>
              <li>
                <Link to="/admin/screens" className="text-blue-600 hover:underline">Phòng chiếu</Link>
              </li>
              <li>
                <Link to="/admin/showtimes" className="text-blue-600 hover:underline">Lịch chiếu phim</Link>
              </li>
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h4 className="font-bold mb-3">Quản lý giao diện</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/admin/banners" className="text-blue-600 hover:underline">Banner trang chủ</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
