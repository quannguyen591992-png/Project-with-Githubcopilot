import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("query") || "";
  const initialStatus = searchParams.get("status") || "all";
  const initialGenre = searchParams.get("genre") || "";
  
  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState(initialStatus);
  const [selectedGenre, setSelectedGenre] = useState(initialGenre);
  const [sortBy, setSortBy] = useState("releaseDate");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Mock genres data
  const [genres] = useState([
    { id: "action", name: "Hành động" },
    { id: "adventure", name: "Phiêu lưu" },
    { id: "animation", name: "Hoạt hình" },
    { id: "comedy", name: "Hài" },
    { id: "crime", name: "Tội phạm" },
    { id: "drama", name: "Chính kịch" },
    { id: "fantasy", name: "Giả tưởng" },
    { id: "horror", name: "Kinh dị" },
    { id: "romance", name: "Lãng mạn" },
    { id: "sci-fi", name: "Khoa học viễn tưởng" },
    { id: "thriller", name: "Hồi hộp" }
  ]);

  // Mock movies data
  useEffect(() => {
    // Simulate API call
    setLoading(true);
    
    setTimeout(() => {
      const mockMovies = [
        {
          id: "1",
          title: "Người Nhện: Du Hành Vũ Trụ",
          originalTitle: "Spider-Man: Across the Universe",
          poster: "https://via.placeholder.com/300x445?text=Spider-Man",
          genres: ["Hành động", "Phiêu lưu", "Hoạt hình"],
          genreIds: ["action", "adventure", "animation"],
          duration: 142,
          releaseDate: "2025-07-10",
          rating: 4.8,
          director: "Joaquim Dos Santos",
          actors: ["Shameik Moore", "Hailee Steinfeld"],
          status: "now_showing"
        },
        {
          id: "2",
          title: "Vua Sư Tử",
          originalTitle: "The Lion King",
          poster: "https://via.placeholder.com/300x445?text=Lion+King",
          genres: ["Hoạt hình", "Phiêu lưu", "Drama"],
          genreIds: ["animation", "adventure", "drama"],
          duration: 118,
          releaseDate: "2025-06-20",
          rating: 4.9,
          director: "Jon Favreau",
          actors: ["Donald Glover", "Beyoncé"],
          status: "now_showing"
        },
        {
          id: "3",
          title: "Fast X",
          originalTitle: "Fast X",
          poster: "https://via.placeholder.com/300x445?text=Fast+X",
          genres: ["Hành động", "Tội phạm", "Hồi hộp"],
          genreIds: ["action", "crime", "thriller"],
          duration: 135,
          releaseDate: "2025-05-18",
          rating: 4.5,
          director: "Louis Leterrier",
          actors: ["Vin Diesel", "Michelle Rodriguez"],
          status: "now_showing"
        },
        {
          id: "4",
          title: "Đảo Hải Tặc: Phim Đỏ",
          originalTitle: "One Piece Film: Red",
          poster: "https://via.placeholder.com/300x445?text=One+Piece",
          genres: ["Hoạt hình", "Phiêu lưu", "Hành động"],
          genreIds: ["animation", "adventure", "action"],
          duration: 115,
          releaseDate: "2025-08-05",
          rating: 4.7,
          director: "Gorō Taniguchi",
          actors: ["Mayumi Tanaka", "Kazuya Nakai"],
          status: "now_showing"
        },
        {
          id: "5",
          title: "Ma Trận: Hồi Sinh",
          originalTitle: "Matrix Resurrections",
          poster: "https://via.placeholder.com/300x445?text=Matrix+Resurrections",
          genres: ["Khoa học viễn tưởng", "Hành động"],
          genreIds: ["sci-fi", "action"],
          duration: 148,
          releaseDate: "2025-09-15",
          rating: 4.2,
          director: "Lana Wachowski",
          actors: ["Keanu Reeves", "Carrie-Anne Moss"],
          status: "coming_soon"
        },
        {
          id: "6",
          title: "Công Viên Kỷ Jura: Thế Giới Mới",
          originalTitle: "Jurassic World: New Era",
          poster: "https://via.placeholder.com/300x445?text=Jurassic+World",
          genres: ["Phiêu lưu", "Khoa học viễn tưởng"],
          genreIds: ["adventure", "sci-fi"],
          duration: 132,
          releaseDate: "2025-09-22",
          rating: 4.3,
          director: "Colin Trevorrow",
          actors: ["Chris Pratt", "Bryce Dallas Howard"],
          status: "coming_soon"
        },
        {
          id: "7",
          title: "Người Dơi: Thành Phố Tội Lỗi",
          originalTitle: "Batman: City of Crime",
          poster: "https://via.placeholder.com/300x445?text=Batman",
          genres: ["Hành động", "Tội phạm"],
          genreIds: ["action", "crime"],
          duration: 155,
          releaseDate: "2025-09-30",
          rating: 4.6,
          director: "Matt Reeves",
          actors: ["Robert Pattinson", "Zoë Kravitz"],
          status: "coming_soon"
        },
        {
          id: "8",
          title: "Avatar: Dòng Chảy Của Nước",
          originalTitle: "Avatar: The Flow of Water",
          poster: "https://via.placeholder.com/300x445?text=Avatar",
          genres: ["Khoa học viễn tưởng", "Phiêu lưu"],
          genreIds: ["sci-fi", "adventure"],
          duration: 162,
          releaseDate: "2025-10-05",
          rating: 4.9,
          director: "James Cameron",
          actors: ["Sam Worthington", "Zoe Saldana"],
          status: "coming_soon"
        }
      ];
      
      // Filter movies based on search criteria
      let filteredMovies = [...mockMovies];
      
      // Filter by status if specified
      if (status !== "all") {
        filteredMovies = filteredMovies.filter(movie => movie.status === status);
      }
      
      // Filter by genre if specified
      if (selectedGenre) {
        filteredMovies = filteredMovies.filter(movie => movie.genreIds.includes(selectedGenre));
      }
      
      // Filter by search query if provided
      if (query) {
        const lowerQuery = query.toLowerCase();
        filteredMovies = filteredMovies.filter(movie => 
          movie.title.toLowerCase().includes(lowerQuery) || 
          movie.originalTitle.toLowerCase().includes(lowerQuery) ||
          movie.director.toLowerCase().includes(lowerQuery) ||
          movie.actors.some(actor => actor.toLowerCase().includes(lowerQuery))
        );
      }
      
      // Sort movies
      switch (sortBy) {
        case "rating":
          filteredMovies.sort((a, b) => b.rating - a.rating);
          break;
        case "title":
          filteredMovies.sort((a, b) => a.title.localeCompare(b.title));
          break;
        case "releaseDate":
        default:
          filteredMovies.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
      }
      
      setMovies(filteredMovies);
      setLoading(false);
    }, 800); // Simulate network delay
  }, [query, status, selectedGenre, sortBy]);

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    
    // Update URL search params
    const newParams = new URLSearchParams();
    if (query) newParams.set("query", query);
    if (status !== "all") newParams.set("status", status);
    if (selectedGenre) newParams.set("genre", selectedGenre);
    
    setSearchParams(newParams);
  };
  
  // Handle sort change
  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Tìm Kiếm Phim</h1>
        <p className="text-gray-600">Tìm phim theo tên, diễn viên, đạo diễn hoặc bộ lọc</p>
      </div>

      {/* Search Filters */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <form onSubmit={handleSearch} className="space-y-4">
          {/* Search Input */}
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Tìm kiếm:</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Nhập tên phim, diễn viên hoặc đạo diễn..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Movie Status Filter */}
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Trạng thái:</label>
              <select
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="all">Tất cả phim</option>
                <option value="now_showing">Đang chiếu</option>
                <option value="coming_soon">Sắp chiếu</option>
              </select>
            </div>
            
            {/* Genre Filter */}
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Thể loại:</label>
              <select
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
              >
                <option value="">Tất cả thể loại</option>
                {genres.map(genre => (
                  <option key={genre.id} value={genre.id}>{genre.name}</option>
                ))}
              </select>
            </div>
            
            {/* Sort By */}
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Sắp xếp theo:</label>
              <select
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                value={sortBy}
                onChange={handleSortChange}
              >
                <option value="releaseDate">Ngày phát hành</option>
                <option value="rating">Đánh giá</option>
                <option value="title">Tên phim</option>
              </select>
            </div>
          </div>
          
          <div>
            <button 
              type="submit" 
              className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 focus:outline-none"
            >
              Tìm kiếm
            </button>
          </div>
        </form>
      </div>

      {/* Search Results */}
      <div>
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
          </div>
        ) : movies.length > 0 ? (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">{movies.length} kết quả được tìm thấy</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {movies.map(movie => (
                <div key={movie.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
                  <Link to={`/movies/${movie.id}`}>
                    <img src={movie.poster} alt={movie.title} className="w-full h-64 object-cover" />
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-1 line-clamp-1">{movie.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{movie.genres.join(', ')}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <span className="text-yellow-500 mr-1">★</span>
                          <span className="text-sm">{movie.rating}/5.0</span>
                        </div>
                        <span className="text-sm text-gray-600">
                          {movie.status === 'now_showing' 
                            ? 'Đang chiếu' 
                            : `KC: ${new Date(movie.releaseDate).toLocaleDateString('vi-VN')}`}
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-10 bg-white rounded-lg shadow">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="mt-2 text-lg font-medium text-gray-900">Không tìm thấy kết quả nào</h3>
            <p className="mt-1 text-gray-500">Vui lòng thử lại với từ khóa hoặc bộ lọc khác.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
