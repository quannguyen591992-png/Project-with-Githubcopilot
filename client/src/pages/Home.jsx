import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MovieService, CinemaService } from "../services";
import { FiStar, FiPlay, FiCalendar, FiMapPin, FiArrowRight, FiTrendingUp, FiUsers, FiAward, FiClock, FiEye, FiFilm } from "react-icons/fi";

const Home = () => {
  // States for movies
  const [nowShowing, setNowShowing] = useState([]);
  const [comingSoon, setComingSoon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Popular cinemas
  const [cinemas, setCinemas] = useState([]);
  
  // Featured movies for hero with enhanced data
  const [featuredMovies, setFeaturedMovies] = useState([
    {
      id: 1,
      title: "Avengers: Secret Wars",
      subtitle: "Cuộc chiến vũ trụ cuối cùng",
      description: "Các siêu anh hùng huyền thoại tập hợp lần cuối để đối mặt với mối đe dọa lớn nhất từ trước đến nay. Một hành trình epik đầy cảm xúc và hành động.",
      background: "https://image.tmdb.org/t/p/w1280/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg",
      poster: "https://via.placeholder.com/300x445?text=Avengers",
      rating: 4.9,
      year: 2025,
      genre: "Hành động, Khoa học viễn tưởng",
      duration: "180 phút",
      director: "Anthony Russo, Joe Russo",
      cast: "Robert Downey Jr., Chris Evans, Scarlett Johansson"
    },
    {
      id: 2,
      title: "Dune: Part Three",
      subtitle: "Hành trình đến thiên đường",
      description: "Paul Atreides tiếp tục cuộc hành trình định mệnh của mình trong vũ trụ Dune đầy nguy hiểm và bí ẩn. Một tác phẩm điện ảnh đỉnh cao.",
      background: "https://image.tmdb.org/t/p/w1280/d9nBoowhjiiYc4FBNtQkPY7c11H.jpg",
      poster: "https://via.placeholder.com/300x445?text=Dune",
      rating: 4.8,
      year: 2025,
      genre: "Khoa học viễn tưởng, Phiêu lưu",
      duration: "165 phút",
      director: "Denis Villeneuve",
      cast: "Timothée Chalamet, Zendaya, Rebecca Ferguson"
    },
    {
      id: 3,
      title: "Spider-Man: Beyond",
      subtitle: "Vượt qua mọi giới hạn",
      description: "Peter Parker phải đối mặt với thử thách lớn nhất trong cuộc đời. Một câu chuyện về trưởng thành, trách nhiệm và hy sinh.",
      background: "https://image.tmdb.org/t/p/w1280/1Rr5SrvHxMXHu5RjKpaMba8VTzi.jpg",
      poster: "https://via.placeholder.com/300x445?text=Spider-Man",
      rating: 4.7,
      year: 2025,
      genre: "Hành động, Siêu anh hùng",
      duration: "148 phút",
      director: "Jon Watts",
      cast: "Tom Holland, Zendaya, Jacob Batalon"
    }
  ]);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Gọi API lấy phim đang chiếu
        const nowPlayingResponse = await MovieService.getNowPlayingMovies({ limit: 8 });
        setNowShowing(nowPlayingResponse.data);
        
        // Gọi API lấy phim sắp chiếu
        const upcomingResponse = await MovieService.getUpcomingMovies({ limit: 8 });
        setComingSoon(upcomingResponse.data);
        
        // Gọi API lấy danh sách rạp
        const cinemasResponse = await CinemaService.getCinemas({ limit: 6 });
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
            title: "Spider-Man: Across the Spider-Verse",
            poster: "https://m.media-amazon.com/images/M/MV5BMzI0NmVkMjEtYmY4MS00ZDMxLTlkZmEtMzU4MDQxYTMzMjU2XkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_SX300.jpg",
            genres: ["Hành động", "Hoạt hình"],
            rating: 4.8,
            duration: 116
          },
          {
            id: 2,
            title: "Guardians of the Galaxy Vol. 3",
            poster: "https://m.media-amazon.com/images/M/MV5BMDgxOTdjMzYtZGQxMS00ZTAzLWI4Y2UtMTQzN2VlYjYyZWRiXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg",
            genres: ["Hành động", "Khoa học viễn tưởng"],
            rating: 4.6,
            duration: 150
          },
          {
            id: 3,
            title: "Fast X",
            poster: "https://image.tmdb.org/t/p/w500/fiVW06jE7z9YnO4trhaMEdclSiC.jpg",
            genres: ["Hành động", "Tội phạm"],
            rating: 4.5,
            duration: 141
          },
          {
            id: 4,
            title: "John Wick: Chapter 4",
            poster: "https://m.media-amazon.com/images/M/MV5BMDExZGMyOTMtMDgyYi00NGIwLWJhMTEtOTdkZGFjNmZiMTEwXkEyXkFqcGdeQXVyMjM4NTM5NDY@._V1_SX300.jpg",
            genres: ["Hành động", "Thriller"],
            rating: 4.7,
            duration: 169
          },
          {
            id: 5,
            title: "The Little Mermaid",
            poster: "https://image.tmdb.org/t/p/w500/ym1dxyOk4jFcSl4Q2zmRrA5BEEN.jpg",
            genres: ["Gia đình", "Nhạc kịch"],
            rating: 4.3,
            duration: 135
          },
          {
            id: 6,
            title: "Transformers: Rise of the Beasts",
            poster: "https://image.tmdb.org/t/p/w500/gPbM0MK8CP8A174rmUwGsADNYKD.jpg",
            genres: ["Hành động", "Khoa học viễn tưởng"],
            rating: 4.4,
            duration: 127
          },
          {
            id: 7,
            title: "Oppenheimer",
            poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
            genres: ["Drama", "Lịch sử"],
            rating: 4.8,
            duration: 180
          },
          {
            id: 8,
            title: "Barbie",
            poster: "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
            genres: ["Hài", "Phiêu lưu"],
            rating: 4.5,
            duration: 114
          }
        ]);
        
        setComingSoon([
          {
            id: 5,
            title: "Indiana Jones 5",
            poster: "https://image.tmdb.org/t/p/w500/Af4bXE63pVsb2FtbW8uYIyPBadD.jpg",
            genres: ["Phiêu lưu", "Hành động"],
            rating: 4.4,
            releaseDate: "2025-10-15"
          },
          {
            id: 6,
            title: "Avatar 3",
            poster: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
            genres: ["Khoa học viễn tưởng", "Phiêu lưu"],
            rating: 4.9,
            releaseDate: "2025-12-20"
          },
          {
            id: 7,
            title: "Mission: Impossible 8",
            poster: "https://image.tmdb.org/t/p/w500/og1FteMFRInoQnlZeWqEn8XpXHh.jpg",
            genres: ["Hành động", "Thriller"],
            rating: 4.6,
            releaseDate: "2025-11-08"
          },
          {
            id: 8,
            title: "The Batman 2",
            poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
            genres: ["Hành động", "Tội phạm"],
            rating: 4.8,
            releaseDate: "2025-10-25"
          }
        ]);
        
        setCinemas([
          {
            id: 1,
            name: "CGV Vincom Landmark 81",
            address: "Tầng B1-B2, Vincom Center Landmark 81, 772 Điện Biên Phủ, Quận Bình Thạnh",
            image: "https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=800&h=600&fit=crop&crop=center",
            screens: 12,
            features: ["IMAX", "4DX", "ScreenX", "VIP"]
          },
          {
            id: 2,
            name: "Galaxy Cinema Nguyễn Du",
            address: "116 Nguyễn Du, Quận 1, TP.HCM",
            image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=600&fit=crop&crop=center",
            screens: 8,
            features: ["Dolby Atmos", "VIP", "Couple Seat"]
          },
          {
            id: 3,
            name: "Lotte Cinema Keangnam",
            address: "Tầng 3, Keangnam Hanoi Landmark Tower, Phạm Hùng, Cầu Giấy, Hà Nội",
            image: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=800&h=600&fit=crop&crop=center",
            screens: 10,
            features: ["IMAX", "VIP", "Gold Class", "Super Plex-G"]
          }
        ]);
      }
    };

    fetchData();
  }, []);

  // Auto-slide effect for hero
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredMovies.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featuredMovies.length]);

  // Enhanced Movie Card Component
  const MovieCard = ({ movie, isComingSoon = false }) => (
    <div className="movie-card group bg-white rounded-2xl overflow-hidden shadow-cinema-md hover:shadow-cinema-lg transition-all duration-500 h-full flex flex-col">
      <div className="relative overflow-hidden flex-shrink-0">
        <img 
          src={movie.poster} 
          alt=""
          className="movie-poster w-full h-80 object-cover"
        />
        
        {/* Movie Overlay */}
        <div className="movie-overlay">
          <div className="p-6 text-center">
            <button className="btn-primary mb-3 transform scale-110">
              <FiPlay className="w-5 h-5 mr-2" />
              {isComingSoon ? 'Đặt trước' : 'Đặt vé ngay'}
            </button>
            <p className="text-white text-sm opacity-90">
              {isComingSoon ? 'Sắp ra mắt' : 'Đang chiếu'}
            </p>
          </div>
        </div>
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-xl flex items-center space-x-1">
          <FiStar className="w-4 h-4 text-yellow-400 fill-current" />
          <span className="font-semibold">{movie.rating}</span>
        </div>
        
        {/* Trending Badge */}
        {movie.rating >= 4.7 && (
          <div className="absolute top-4 left-4 bg-gradient-cinema text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
            <FiTrendingUp className="w-3 h-3" />
            <span>HOT</span>
          </div>
        )}
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-bold text-lg text-gray-900 mb-3 line-clamp-2 group-hover:text-cinema-primary transition-colors duration-300 flex-shrink-0">
          {movie.title}
        </h3>
        
        <div className="flex flex-wrap gap-2 mb-4 flex-shrink-0">
          {movie.genres?.map((genre, index) => (
            <span key={index} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full font-medium">
              {genre}
            </span>
          ))}
        </div>
        
        <div className="space-y-2 mt-auto">
          {isComingSoon ? (
            <div className="flex items-center text-sm text-gray-600">
              <FiCalendar className="w-4 h-4 mr-2 text-cinema-primary" />
              <span className="font-medium">Khởi chiếu: {movie.releaseDate}</span>
            </div>
          ) : (
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center">
                <FiClock className="w-4 h-4 mr-2 text-cinema-primary" />
                <span>{movie.duration} phút</span>
              </div>
              <Link 
                to={`/movies/${movie.id}`} 
                className="text-cinema-primary hover:text-cinema-primary-dark font-semibold flex items-center space-x-1 group"
              >
                <span>Chi tiết</span>
                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Enhanced Cinema Card Component
  const CinemaCard = ({ cinema }) => (
    <div className="card-modern group cursor-pointer h-full flex flex-col">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img 
          src={cinema.image} 
          alt={cinema.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
        
        {/* Features Badge */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-1">
          {cinema.features?.slice(0, 2).map((feature, index) => (
            <span key={index} className="bg-cinema-primary text-white text-xs px-2 py-1 rounded-full font-medium">
              {feature}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-cinema-primary transition-colors duration-300 line-clamp-2 min-h-[3.5rem]">
          {cinema.name}
        </h3>
        
        <div className="flex items-start space-x-3 text-gray-600 mb-4 flex-1">
          <FiMapPin className="w-5 h-5 mt-1 flex-shrink-0 text-cinema-primary" />
          <span className="text-sm leading-relaxed line-clamp-2">{cinema.address}</span>
        </div>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span className="flex items-center space-x-1">
              <FiEye className="w-4 h-4" />
              <span>{cinema.screens} phòng</span>
            </span>
            {cinema.features && (
              <span className="text-cinema-primary font-medium">
                +{cinema.features.length} tiện ích
              </span>
            )}
          </div>
          
          <Link 
            to={`/cinemas/${cinema.id}`} 
            className="btn-ghost text-sm group"
          >
            <span>Xem chi tiết</span>
            <FiArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </div>
  );

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-gray-200 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-20 h-20 border-4 border-cinema-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="mt-4 text-gray-600 font-medium">Đang tải nội dung...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Professional Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {featuredMovies.map((movie, index) => (
          <div
            key={movie.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
              <div 
                style={{
                  backgroundImage: `url(${movie.background})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            </div>
            
            {/* Content */}
            <div className="relative z-10 h-full flex items-center">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {/* Text Content */}
                  <div className="text-white space-y-8 animate-slide-left">
                    <div className="space-y-4">
                      <p className="text-cinema-secondary font-semibold text-lg tracking-wide">
                        {movie.year} • {movie.genre}
                      </p>
                      <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                        {movie.title}
                      </h1>
                      <h2 className="text-2xl lg:text-3xl text-gray-300 font-light">
                        {movie.subtitle}
                      </h2>
                    </div>
                    
                    <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
                      {movie.description}
                    </p>
                    
                    {/* Movie Stats */}
                    <div className="flex flex-wrap gap-6 text-sm">
                      <div className="flex items-center space-x-2">
                        <FiStar className="w-5 h-5 text-yellow-400 fill-current" />
                        <span className="font-semibold">{movie.rating}/5</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <FiClock className="w-5 h-5 text-cinema-secondary" />
                        <span>{movie.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <FiUsers className="w-5 h-5 text-cinema-secondary" />
                        <span>Đạo diễn: {movie.director}</span>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button className="btn-primary text-lg px-8 py-4">
                        <FiPlay className="w-6 h-6 mr-3" />
                        Đặt vé ngay
                      </button>
                      <button className="btn-outline text-lg px-8 py-4">
                        Xem trailer
                      </button>
                    </div>
                  </div>
                  
                  {/* Movie Poster */}
                  <div className="hidden lg:block animate-slide-right">
                    <div className="relative">
                      <img 
                        src={movie.poster} 
                        alt=""
                        className="w-96 h-auto rounded-3xl shadow-cinema-xl transform hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute -inset-4 bg-gradient-to-r from-cinema-primary/20 to-cinema-secondary/20 rounded-3xl blur-xl opacity-60"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Hero Navigation Dots */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex space-x-3">
            {featuredMovies.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-white scale-125' 
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cinema-primary/5 to-cinema-secondary/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: FiFilm, label: "Phim đang chiếu", value: "50+", color: "text-cinema-primary" },
              { icon: FiMapPin, label: "Rạp chiếu phim", value: "25+", color: "text-cinema-secondary" },
              { icon: FiUsers, label: "Khách hàng hài lòng", value: "100K+", color: "text-green-600" },
              { icon: FiAward, label: "Giải thưởng", value: "15+", color: "text-purple-600" }
            ].map((stat, index) => (
              <div key={index} className="text-center animate-fade-scale" style={{animationDelay: `${index * 0.1}s`}}>
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 mb-4 ${stat.color}`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Now Showing Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Phim <span className="text-cinema-gradient">Đang Chiếu</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Khám phá những bộ phim hot nhất hiện tại với chất lượng hình ảnh và âm thanh tuyệt vời
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {nowShowing.map((movie, index) => (
              <div key={movie.id} className="animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/search" className="btn-outline text-lg px-8 py-4">
              Xem tất cả phim đang chiếu
              <FiArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Phim <span className="text-cinema-gradient">Sắp Chiếu</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Đặt trước vé cho những bộ phim được mong chờ nhất năm 2025
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {comingSoon.map((movie, index) => (
              <div key={movie.id} className="animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
                <MovieCard movie={movie} isComingSoon={true} />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/search?upcoming=true" className="btn-outline text-lg px-8 py-4">
              Xem tất cả phim sắp chiếu
              <FiArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Premium Cinemas Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cinema-primary/10 to-cinema-secondary/10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Hệ Thống <span className="text-cinema-secondary">Rạp Premium</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Trải nghiệm điện ảnh đẳng cấp tại các rạp chiếu hiện đại nhất
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cinemas.map((cinema, index) => (
              <div key={cinema.id} className="animate-slide-up h-full" style={{animationDelay: `${index * 0.1}s`}}>
                <CinemaCard cinema={cinema} />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/cinemas" className="btn-primary text-lg px-8 py-4">
              Khám phá tất cả rạp chiếu
              <FiArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-cinema relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Đăng Ký Nhận Thông Tin
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Nhận thông báo sớm nhất về phim mới, ưu đãi đặc biệt và sự kiện độc quyền
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Nhập email của bạn"
                className="flex-1 px-6 py-4 rounded-2xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 text-lg"
              />
              <button className="btn-secondary text-lg px-8 py-4 bg-white text-cinema-primary hover:bg-gray-100">
                Đăng ký ngay
              </button>
            </div>
            
            <p className="text-sm opacity-75 mt-4">
              Chúng tôi cam kết bảo vệ thông tin cá nhân của bạn
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;