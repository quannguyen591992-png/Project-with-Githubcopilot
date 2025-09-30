import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCinemaId, setSelectedCinemaId] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [showTimes, setShowTimes] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Mock authentication state
  
  // Get dates for the next 7 days
  const getDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        value: date.toISOString().split('T')[0],
        display: date.toLocaleDateString('vi-VN', { 
          weekday: 'short', 
          day: 'numeric', 
          month: 'numeric' 
        })
      });
    }
    return dates;
  };
  
  const [dates] = useState(getDates());
  
  // Mock cinemas data
  const [cinemas] = useState([
    { id: 1, name: "Cinema Star Quận 1" },
    { id: 2, name: "Cinema Star Quận 7" },
    { id: 3, name: "Cinema Star Hà Nội" },
    { id: 4, name: "Cinema Star Đà Nẵng" }
  ]);
  
  // Mock reviews data
  const [reviews, setReviews] = useState([
    {
      id: 1,
      userName: "Nguyễn Văn A",
      rating: 4.5,
      comment: "Phim rất hay, diễn viên diễn xuất tốt và cốt truyện lôi cuốn.",
      date: "2025-07-28"
    },
    {
      id: 2,
      userName: "Trần Thị B",
      rating: 5,
      comment: "Một trong những bộ phim tuyệt vời nhất tôi từng xem. Đặc biệt là phần âm thanh và hình ảnh.",
      date: "2025-07-25"
    },
    {
      id: 3,
      userName: "Lê Văn C",
      rating: 3.5,
      comment: "Phim khá hay nhưng cốt truyện hơi lê thê ở một số đoạn. Tổng thể thì vẫn đáng xem.",
      date: "2025-07-20"
    }
  ]);
  
  // Mock movie data (normally would be fetched from API)
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockMovies = [
        {
          id: "1",
          title: "Người Nhện: Du Hành Vũ Trụ",
          originalTitle: "Spider-Man: Across the Universe",
          poster: "https://via.placeholder.com/500x750?text=Spider-Man",
          backdropImage: "https://via.placeholder.com/1280x720?text=Spider-Man+Backdrop",
          genres: ["Hành động", "Phiêu lưu", "Hoạt hình"],
          duration: 142,
          releaseDate: "2025-07-10",
          rating: 4.8,
          director: "Joaquim Dos Santos",
          actors: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac", "Jake Johnson"],
          ageRating: "P13",
          trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          overview: "Miles Morales trở lại với phần tiếp theo của bom tấn hoạt hình đoạt giải Oscar - Spider-Man: Across the Spider-Verse. Sau khi đoàn tụ với Gwen Stacy, Spider-Man thân thiện phải du hành qua Spider-Verse để bảo vệ những người thân yêu."
        },
        {
          id: "2",
          title: "Vua Sư Tử",
          originalTitle: "The Lion King",
          poster: "https://via.placeholder.com/500x750?text=Lion+King",
          backdropImage: "https://via.placeholder.com/1280x720?text=Lion+King+Backdrop",
          genres: ["Hoạt hình", "Phiêu lưu", "Drama"],
          duration: 118,
          releaseDate: "2025-06-20",
          rating: 4.9,
          director: "Jon Favreau",
          actors: ["Donald Glover", "Beyoncé", "Seth Rogen", "Chiwetel Ejiofor"],
          ageRating: "P",
          trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          overview: "Bộ phim kể về cuộc hành trình của Simba để trở thành vua sư tử sau cái chết của cha mình, Mufasa, và những thử thách mà anh ta phải đối mặt từ người chú độc ác Scar."
        },
        {
          id: "3",
          title: "Fast X",
          originalTitle: "Fast X",
          poster: "https://via.placeholder.com/500x750?text=Fast+X",
          backdropImage: "https://via.placeholder.com/1280x720?text=Fast+X+Backdrop",
          genres: ["Hành động", "Tội phạm", "Hồi hộp"],
          duration: 135,
          releaseDate: "2025-05-18",
          rating: 4.5,
          director: "Louis Leterrier",
          actors: ["Vin Diesel", "Michelle Rodriguez", "Jason Statham", "Jason Momoa"],
          ageRating: "C18",
          trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          overview: "Dom Toretto và gia đình của anh đối mặt với kẻ thù nguy hiểm nhất của họ cho đến nay: một mối đe dọa khủng khiếp từ quá khứ, đầy thù hận, quyết tâm làm cho gia đình tan rã và phá hủy mọi thứ Dom yêu thương."
        },
        {
          id: "4",
          title: "Đảo Hải Tặc: Phim Đỏ",
          originalTitle: "One Piece Film: Red",
          poster: "https://via.placeholder.com/500x750?text=One+Piece",
          backdropImage: "https://via.placeholder.com/1280x720?text=One+Piece+Backdrop",
          genres: ["Hoạt hình", "Phiêu lưu", "Hành động"],
          duration: 115,
          releaseDate: "2025-08-05",
          rating: 4.7,
          director: "Gorō Taniguchi",
          actors: ["Mayumi Tanaka", "Shuichi Ikeda", "Hiroaki Hirata", "Kazuya Nakai"],
          ageRating: "P13",
          trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          overview: "Bộ phim kể về Uta, ca sĩ được yêu thích nhất thế giới, lần đầu tiên xuất hiện trước công chúng. Giọng hát của cô được mô tả là 'đến từ một thế giới khác', và cô sẽ tổ chức một buổi hòa nhạc trực tiếp."
        }
      ];
      
      const foundMovie = mockMovies.find(m => m.id === id) || mockMovies[0];
      setMovie(foundMovie);
      setLoading(false);
    }, 1000);
  }, [id]);
  
  // Generate available showtimes when cinema and date are selected
  useEffect(() => {
    if (selectedCinemaId && selectedDate) {
      // Simulate API call to get available times
      const times = [];
      // Generate 3-6 random showtimes
      const numTimes = Math.floor(Math.random() * 4) + 3;
      for (let i = 0; i < numTimes; i++) {
        const hour = Math.floor(Math.random() * 14) + 10; // 10 AM to 11 PM
        const minute = Math.floor(Math.random() * 4) * 15; // 0, 15, 30, 45
        times.push(`${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`);
      }
      
      // Sort times
      times.sort();
      setShowTimes(times);
      // Reset selected time
      setSelectedTime("");
    } else {
      setShowTimes([]);
    }
  }, [selectedCinemaId, selectedDate]);
  
  const handleBooking = () => {
    if (!isLoggedIn) {
      // Redirect to login if not logged in
      navigate('/login?redirect=/movies/' + id + '#booking');
      return;
    }
    
    if (selectedCinemaId && selectedDate && selectedTime) {
      // Navigate to booking page
      navigate(`/booking?cinemaId=${selectedCinemaId}&movieId=${id}&date=${selectedDate}&time=${selectedTime}`);
    }
  };
  
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    
    if (!isLoggedIn) {
      navigate('/login?redirect=/movies/' + id + '#reviews');
      return;
    }
    
    // Add review logic would go here
    alert("Chức năng đánh giá sẽ được triển khai sau!");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-10">
          <h2 className="text-2xl font-bold text-gray-800">Không tìm thấy phim</h2>
          <p className="mt-4 mb-8">Phim bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
          <Link to="/" className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700">
            Quay lại trang chủ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-12">
      {/* Movie Backdrop and Info Section */}
      <div 
        className="relative bg-cover bg-center h-96 mb-8" 
        style={{ backgroundImage: `url(${movie.backdropImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent"></div>
        <div className="container mx-auto px-4 h-full flex items-end pb-8 relative z-10">
          <div className="flex flex-col md:flex-row">
            <div className="w-40 h-60 md:w-48 md:h-72 flex-shrink-0 rounded-lg overflow-hidden shadow-lg mb-4 md:mb-0 bg-white">
              <img 
                src={movie.poster} 
                alt={movie.title} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:ml-8 text-white">
              <h1 className="text-3xl md:text-4xl font-bold">{movie.title}</h1>
              <p className="text-lg text-gray-300 mt-1">{movie.originalTitle}</p>
              
              <div className="mt-4 flex flex-wrap items-center">
                <span className="mr-4 bg-red-600 text-white px-2 py-1 rounded text-sm">
                  {movie.ageRating}
                </span>
                <span className="mr-4 flex items-center">
                  <span className="text-yellow-400 mr-1">★</span>
                  <span>{movie.rating}/5.0</span>
                </span>
                <span className="mr-4">{movie.duration} phút</span>
                <span>{new Date(movie.releaseDate).toLocaleDateString('vi-VN')}</span>
              </div>
              
              <div className="mt-3">
                <p className="text-gray-300">{movie.genres.join(', ')}</p>
              </div>
              
              <div className="mt-4">
                <a 
                  href="#booking" 
                  className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 mr-4 inline-block"
                >
                  Đặt vé
                </a>
                <a 
                  href="#trailer" 
                  className="bg-transparent border border-white text-white px-6 py-2 rounded hover:bg-white hover:text-red-600 inline-block"
                >
                  Xem trailer
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Movie Details */}
          <div className="lg:col-span-2">
            {/* Synopsis */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
              <h2 className="text-2xl font-bold mb-4">Nội dung phim</h2>
              <p className="text-gray-700">{movie.overview}</p>
            </div>
            
            {/* Trailer */}
            <div id="trailer" className="bg-white p-6 rounded-lg shadow-md mb-8">
              <h2 className="text-2xl font-bold mb-4">Trailer</h2>
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  title={`${movie.title} trailer`}
                  className="w-full h-96"
                  src={movie.trailer}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            
            {/* Cast & Crew */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
              <h2 className="text-2xl font-bold mb-4">Diễn viên & Đoàn phim</h2>
              <div className="mb-4">
                <h3 className="font-bold text-lg mb-2">Đạo diễn:</h3>
                <p>{movie.director}</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Diễn viên chính:</h3>
                <p>{movie.actors.join(', ')}</p>
              </div>
            </div>
            
            {/* Reviews */}
            <div id="reviews" className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4">Đánh giá từ khán giả</h2>
              
              {/* Review List */}
              <div className="mb-8">
                {reviews.map(review => (
                  <div key={review.id} className="border-b border-gray-200 py-4 last:border-b-0">
                    <div className="flex justify-between items-center mb-2">
                      <div className="font-bold">{review.userName}</div>
                      <div className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString('vi-VN')}</div>
                    </div>
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-500 mr-2">
                        {[...Array(5)].map((_, i) => (
                          <span key={i}>
                            {i < Math.floor(review.rating) ? (
                              <span>★</span>
                            ) : i < review.rating ? (
                              <span>½</span>
                            ) : (
                              <span className="text-gray-300">★</span>
                            )}
                          </span>
                        ))}
                      </div>
                      <span>{review.rating}/5</span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
              
              {/* Review Form */}
              <div>
                <h3 className="font-bold text-lg mb-4">Để lại đánh giá của bạn</h3>
                <form onSubmit={handleReviewSubmit}>
                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">
                      Đánh giá:
                    </label>
                    <div className="flex text-2xl text-gray-400">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          className="mr-1 focus:outline-none hover:text-yellow-500"
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">
                      Nhận xét:
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      rows="4"
                      placeholder="Nhập nhận xét của bạn về bộ phim này..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 focus:outline-none"
                  >
                    Gửi đánh giá
                  </button>
                </form>
              </div>
            </div>
          </div>
          
          {/* Right Column - Booking Section */}
          <div>
            <div id="booking" className="bg-white p-6 rounded-lg shadow-md sticky top-4">
              <h2 className="text-2xl font-bold mb-4">Đặt vé</h2>
              
              {/* Cinema Select */}
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Chọn rạp:
                </label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={selectedCinemaId}
                  onChange={(e) => setSelectedCinemaId(e.target.value)}
                >
                  <option value="">-- Chọn rạp chiếu --</option>
                  {cinemas.map(cinema => (
                    <option key={cinema.id} value={cinema.id}>
                      {cinema.name}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Date Select */}
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Chọn ngày:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {dates.map(date => (
                    <button
                      key={date.value}
                      type="button"
                      className={`p-2 border rounded-lg text-center text-sm ${
                        selectedDate === date.value
                          ? 'bg-red-600 text-white border-red-600'
                          : 'border-gray-300 hover:border-red-600'
                      }`}
                      onClick={() => setSelectedDate(date.value)}
                    >
                      {date.display}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Time Select */}
              {showTimes.length > 0 && (
                <div className="mb-6">
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Chọn giờ:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {showTimes.map(time => (
                      <button
                        key={time}
                        type="button"
                        className={`p-2 border rounded-lg text-center ${
                          selectedTime === time
                            ? 'bg-red-600 text-white border-red-600'
                            : 'border-gray-300 hover:border-red-600'
                        }`}
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Continue to Booking Button */}
              <button
                type="button"
                className={`w-full py-3 rounded-lg text-white font-bold ${
                  selectedCinemaId && selectedDate && selectedTime
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
                disabled={!selectedCinemaId || !selectedDate || !selectedTime}
                onClick={handleBooking}
              >
                Tiếp tục
              </button>
              
              {!selectedCinemaId || !selectedDate || !selectedTime ? (
                <p className="text-sm text-gray-500 mt-2 text-center">
                  Vui lòng chọn rạp, ngày và giờ chiếu
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
