import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import AdminLayout from './components/AdminLayout'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import AuthProvider from './components/AuthProvider'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import SearchResults from './pages/SearchResults'
import Cinemas from './pages/Cinemas'
import Calendar from './pages/Calendar'
import Login from './pages/Login'
import TestLogin from './pages/TestLogin'
import Register from './pages/Register'
import TestConnection from './pages/TestConnection'
import TestHealthEndpoint from './pages/TestHealthEndpoint'
import AdminDashboard from './pages/admin/Dashboard'
import AdminMovies from './pages/admin/Movies'
import AdminGenres from './pages/admin/Genres'
import AdminEpisodes from './pages/admin/Episodes'
import AdminReviews from './pages/admin/Reviews'
import BannerManagement from './pages/admin/BannerManagement'
import CinemaManagement from './pages/admin/CinemaManagement'
import CinemaForm from './pages/admin/CinemaForm'
import ScreenManagement from './pages/admin/ScreenManagement'
import ShowtimeManagement from './pages/admin/ShowtimeManagement'

// Tạm thời dùng component đơn giản cho các trang khác
const Profile = () => <div className="p-4"><h1 className="text-2xl font-bold mb-4">Trang Hồ Sơ</h1><p>Chức năng đang phát triển</p></div>
const Favorites = () => <div className="p-4"><h1 className="text-2xl font-bold mb-4">Phim Yêu Thích</h1><p>Chức năng đang phát triển</p></div>
const Watchlist = () => <div className="p-4"><h1 className="text-2xl font-bold mb-4">Danh Sách Theo Dõi</h1><p>Chức năng đang phát triển</p></div>
const NotFound = () => <div className="p-4"><h1 className="text-2xl font-bold mb-4">Không Tìm Thấy Trang</h1><p>Trang bạn tìm không tồn tại</p></div>

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="movies/:id" element={<MovieDetails />} />
          <Route path="search" element={<SearchResults />} />
          <Route path="cinemas" element={<Cinemas />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="login" element={<Login />} />
          <Route path="testlogin" element={<TestLogin />} />
          <Route path="register" element={<Register />} />
          <Route path="test" element={<TestConnection />} />
          <Route path="health-test" element={<TestHealthEndpoint />} />
          
          {/* Protected Routes for authenticated users */}
          <Route element={<ProtectedRoute allowedRoles={['USER', 'ADMIN']} />}>
            <Route path="profile" element={<Profile />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="watchlist" element={<Watchlist />} />
            <Route path="bookings" element={<Profile />} />
            <Route path="credit-card" element={<Profile />} />
          </Route>
          
          {/* Admin Routes */}
          <Route element={<AdminRoute />}>
            <Route path="admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="movies" element={<AdminMovies />} />
              <Route path="genres" element={<AdminGenres />} />
              <Route path="cinemas" element={<CinemaManagement />} />
              <Route path="cinemas/add" element={<CinemaForm />} />
              <Route path="cinemas/edit/:id" element={<CinemaForm />} />
              <Route path="screens" element={<ScreenManagement />} />
              <Route path="showtimes" element={<ShowtimeManagement />} />
              <Route path="banners" element={<BannerManagement />} />
              <Route path="reviews" element={<AdminReviews />} />
            </Route>
          </Route>
          
          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
