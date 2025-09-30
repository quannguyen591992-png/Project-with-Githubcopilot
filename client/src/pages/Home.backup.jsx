import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MovieService, CinemaService } from "../services";
import HomeBanner from "../components/HomeBanner";

const Home = () => {
  // States for movies
  const [nowShowing, setNowShowing] = useState([]);
  const [comingSoon, setComingSoon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Popular cinemas
  const [cinemas, setCinemas] = useState([]);
  
  // Promotions
  const [promotions, setPromotions] = useState([
    {
      id: 1,
      title: "Khuyến mãi mùa hè - Giảm 30% tất cả vé",
      description: "Áp dụng cho tất cả các suất chiếu từ thứ 2 đến thứ 5",
      image: "https://via.placeholder.com/800x400?text=Summer+Promo",
      endDate: "31/08/2025"
    },
    {
      id: 2,
      title: "Combo bắp nước chỉ 79.000đ",
      description: "1 bắp lớn + 1 nước lớn, áp dụng mọi ngày trong tuần",
      image: "https://via.placeholder.com/800x400?text=Popcorn+Combo",
      endDate: "30/09/2025"
    }
  ]);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Gọi API lấy phim đang chiếu
        const nowPlayingResponse = await MovieService.getNowPlayingMovies({ limit: 4 });
        setNowShowing(nowPlayingResponse.data);
        
        // Gọi API lấy phim sắp chiếu
        const upcomingResponse = await MovieService.getUpcomingMovies({ limit: 4 });
        setComingSoon(upcomingResponse.data);
        
        // Gọi API lấy danh sách rạp
        const cinemasResponse = await CinemaService.getCinemas({ limit: 3 });
        setCinemas(cinemasResponse.data);
        
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Không thể tải dữ liệu. Vui lòng thử lại sau.");
        setLoading(false);
        
        // Fallback to mock data if API fails
        setNowShowing([
          {
            id: 1,
            title: "Người Nhện: Du Hành Vũ Trụ",
            poster: "https://via.placeholder.com/300x445?text=Spider-Man",
            genres: ["Hành động", "Phiêu lưu"],
            rating: 4.8
          },
          {
            id: 2,
            title: "Vua Sư Tử",
            poster: "https://via.placeholder.com/300x445?text=Lion+King",
            genres: ["Hoạt hình", "Phiêu lưu"],
            rating: 4.9
          },
          {
            id: 3,
            title: "Fast X",
            poster: "https://via.placeholder.com/300x445?text=Fast+X",
            genres: ["Hành động", "Tội phạm"],
            rating: 4.5
          },
          {
            id: 4,
            title: "Đảo Hải Tặc: Phim Đỏ",
            poster: "https://via.placeholder.com/300x445?text=One+Piece",
            genres: ["Hoạt hình", "Phiêu lưu"],
            rating: 4.7
          }
        ]);
        
        setComingSoon([
          {
            id: 5,
            title: "Ma Trận: Hồi Sinh",
            poster: "https://via.placeholder.com/300x445?text=Matrix+Resurrections",
            genres: ["Khoa học viễn tưởng", "Hành động"],
            releaseDate: "15/09/2025"
          },
          {
            id: 6,
            title: "Công Viên Kỷ Jura: Thế Giới Mới",
            poster: "https://via.placeholder.com/300x445?text=Jurassic+World",
            genres: ["Phiêu lưu", "Khoa học viễn tưởng"],
            releaseDate: "22/09/2025"
          },
          {
            id: 7,
            title: "Người Dơi: Thành Phố Tội Lỗi",
            poster: "https://via.placeholder.com/300x445?text=Batman",
            genres: ["Hành động", "Tội phạm"],
            releaseDate: "30/09/2025"
          },
          {
            id: 8,
            title: "Avatar: Dòng Chảy Của Nước",
            poster: "https://via.placeholder.com/300x445?text=Avatar",
            genres: ["Khoa học viễn tưởng", "Phiêu lưu"],
            releaseDate: "05/10/2025"
          }
        ]);
        
        setCinemas([
          {
            id: 1,
            name: "Cinema Star Quận 1",
            address: "123 Nguyễn Huệ, Quận 1, TP.HCM",
            image: "https://via.placeholder.com/500x300?text=Cinema+Star+Q1"
          },
          {
            id: 2,
            name: "Cinema Star Quận 7",
            address: "456 Nguyễn Văn Linh, Quận 7, TP.HCM",
            image: "https://via.placeholder.com/500x300?text=Cinema+Star+Q7"
          },
          {
            id: 3,
            name: "Cinema Star Hà Nội",
            address: "789 Láng Hạ, Đống Đa, Hà Nội",
            image: "https://via.placeholder.com/500x300?text=Cinema+Star+HN"
          }
        ]);
      }
    };

    fetchData();
  }, []);
  
  // Movie card component
  const MovieCard = ({ movie, isNowShowing }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <Link to={`/movies/${movie.id}`}>
        <img src={movie.poster} alt={movie.title} className="w-full h-64 object-cover" />
        <div className="p-4">
          <h3 className="font-bold text-lg mb-1 line-clamp-1">{movie.title}</h3>
          <p className="text-sm text-gray-600 mb-2">{movie.genres.join(', ')}</p>
          {isNowShowing ? (
            <div className="flex items-center">
              <span className="text-yellow-500 mr-1">★</span>
              <span className="text-sm">{movie.rating}/5.0</span>
              <Link to={`/movies/${movie.id}#booking`} className="ml-auto bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">
                Đặt vé
              </Link>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Khởi chiếu: {movie.releaseDate}</span>
              <Link to={`/movies/${movie.id}`} className="ml-auto bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700">
                Chi tiết
              </Link>
            </div>
          )}
        </div>
      </Link>
    </div>
  );

  return (
    <div>
      {/* Home Banner Carousel */}
      <HomeBanner />

      {/* Now Showing */}
      <section className="mb-12 mt-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Phim Đang Chiếu</h2>
          <Link to="/search?status=now_showing" className="text-red-600 hover:text-red-800">
            Xem tất cả &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {nowShowing.map(movie => (
            <MovieCard key={movie.id} movie={movie} isNowShowing={true} />
          ))}
        </div>
      </section>

      {/* Promotions */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Ưu Đãi</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {promotions.map(promo => (
            <div key={promo.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
              <img src={promo.image} alt={promo.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{promo.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{promo.description}</p>
                <p className="text-sm text-red-600">Có hiệu lực đến: {promo.endDate}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Coming Soon */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Phim Sắp Chiếu</h2>
          <Link to="/search?status=coming_soon" className="text-red-600 hover:text-red-800">
            Xem tất cả &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {comingSoon.map(movie => (
            <MovieCard key={movie.id} movie={movie} isNowShowing={false} />
          ))}
        </div>
      </section>

      {/* Cinemas */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Rạp Chiếu Phim</h2>
          <Link to="/cinemas" className="text-red-600 hover:text-red-800">
            Xem tất cả &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cinemas.map(cinema => (
            <Link 
              key={cinema.id} 
              to={`/cinemas/${cinema.id}`}
              className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105"
            >
              <img src={cinema.image} alt={cinema.name} className="w-full h-40 object-cover" />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{cinema.name}</h3>
                <p className="text-sm text-gray-600">{cinema.address}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
