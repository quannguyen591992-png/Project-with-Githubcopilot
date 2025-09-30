import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

const Calendar = () => {
  const [searchParams] = useSearchParams();
  const initialCinemaId = searchParams.get("cinema");
  const initialMovieId = searchParams.get("movie");
  const initialDate = searchParams.get("date") || new Date().toISOString().split('T')[0];

  // Mock data (replace with API calls)
  const [cinemas, setCinemas] = useState([
    { id: 1, name: "Cinema Star Quận 1" },
    { id: 2, name: "Cinema Star Quận 7" },
    { id: 3, name: "Cinema Star Hà Nội" },
    { id: 4, name: "Cinema Star Đà Nẵng" },
    { id: 5, name: "Cinema Star Nha Trang" }
  ]);

  const [movies, setMovies] = useState([
    { id: 1, title: "Người Nhện: Du Hành Vũ Trụ" },
    { id: 2, title: "Vua Sư Tử" },
    { id: 3, title: "Fast X" },
    { id: 4, title: "Đảo Hải Tặc: Phim Đỏ" }
  ]);

  // Current date and next 6 days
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

  const [dates, setDates] = useState(getDates());
  
  // Search state
  const [selectedCinemaId, setSelectedCinemaId] = useState(initialCinemaId ? Number(initialCinemaId) : null);
  const [selectedMovieId, setSelectedMovieId] = useState(initialMovieId ? Number(initialMovieId) : null);
  const [selectedDate, setSelectedDate] = useState(initialDate);
  
  // Showtime results
  const [showtimes, setShowtimes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Generate mock showtimes based on selection
  useEffect(() => {
    // Only search if we have at least one criteria
    if (selectedCinemaId || selectedMovieId || selectedDate) {
      setIsLoading(true);
      
      // Simulate API call
      setTimeout(() => {
        const mockShowtimes = [];
        
        // If cinema is selected, show all movies in that cinema on the selected date
        if (selectedCinemaId && !selectedMovieId) {
          for (let movie of movies) {
            const times = [];
            // Generate 2-4 random showtimes
            const numTimes = Math.floor(Math.random() * 3) + 2;
            for (let i = 0; i < numTimes; i++) {
              const hour = Math.floor(Math.random() * 14) + 10; // 10 AM to 11 PM
              const minute = Math.floor(Math.random() * 4) * 15; // 0, 15, 30, 45
              times.push(`${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`);
            }
            
            // Sort times
            times.sort();
            
            mockShowtimes.push({
              cinemaId: selectedCinemaId,
              cinemaName: cinemas.find(c => c.id === selectedCinemaId)?.name || "Unknown Cinema",
              movieId: movie.id,
              movieTitle: movie.title,
              date: selectedDate,
              times: times
            });
          }
        }
        // If movie is selected, show all cinemas showing that movie on the selected date
        else if (selectedMovieId && !selectedCinemaId) {
          for (let cinema of cinemas) {
            // 70% chance this cinema shows the movie
            if (Math.random() > 0.3) {
              const times = [];
              const numTimes = Math.floor(Math.random() * 3) + 2;
              for (let i = 0; i < numTimes; i++) {
                const hour = Math.floor(Math.random() * 14) + 10; 
                const minute = Math.floor(Math.random() * 4) * 15;
                times.push(`${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`);
              }
              
              times.sort();
              
              mockShowtimes.push({
                cinemaId: cinema.id,
                cinemaName: cinema.name,
                movieId: selectedMovieId,
                movieTitle: movies.find(m => m.id === selectedMovieId)?.title || "Unknown Movie",
                date: selectedDate,
                times: times
              });
            }
          }
        }
        // If both cinema and movie are selected
        else if (selectedCinemaId && selectedMovieId) {
          const times = [];
          const numTimes = Math.floor(Math.random() * 5) + 3;
          for (let i = 0; i < numTimes; i++) {
            const hour = Math.floor(Math.random() * 14) + 10; 
            const minute = Math.floor(Math.random() * 4) * 15;
            times.push(`${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`);
          }
          
          times.sort();
          
          mockShowtimes.push({
            cinemaId: selectedCinemaId,
            cinemaName: cinemas.find(c => c.id === selectedCinemaId)?.name || "Unknown Cinema",
            movieId: selectedMovieId,
            movieTitle: movies.find(m => m.id === selectedMovieId)?.title || "Unknown Movie",
            date: selectedDate,
            times: times
          });
        }
        // If only date is selected
        else if (selectedDate) {
          // Show 5 random combinations
          for (let i = 0; i < 5; i++) {
            const randomCinema = cinemas[Math.floor(Math.random() * cinemas.length)];
            const randomMovie = movies[Math.floor(Math.random() * movies.length)];
            
            const times = [];
            const numTimes = Math.floor(Math.random() * 3) + 1;
            for (let j = 0; j < numTimes; j++) {
              const hour = Math.floor(Math.random() * 14) + 10; 
              const minute = Math.floor(Math.random() * 4) * 15;
              times.push(`${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`);
            }
            
            times.sort();
            
            mockShowtimes.push({
              cinemaId: randomCinema.id,
              cinemaName: randomCinema.name,
              movieId: randomMovie.id,
              movieTitle: randomMovie.title,
              date: selectedDate,
              times: times
            });
          }
        }
        
        setShowtimes(mockShowtimes);
        setIsLoading(false);
      }, 800); // Simulate network delay
    } else {
      setShowtimes([]);
    }
  }, [selectedCinemaId, selectedMovieId, selectedDate]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Lịch Chiếu Phim</h1>
        <p className="text-gray-600">Tìm kiếm lịch chiếu theo rạp, phim hoặc ngày</p>
      </div>
      
      {/* Search Criteria */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Cinema Selection */}
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Chọn rạp chiếu:</label>
            <select 
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              value={selectedCinemaId || ""}
              onChange={(e) => setSelectedCinemaId(e.target.value ? Number(e.target.value) : null)}
            >
              <option value="">Tất cả rạp chiếu</option>
              {cinemas.map(cinema => (
                <option key={cinema.id} value={cinema.id}>{cinema.name}</option>
              ))}
            </select>
          </div>
          
          {/* Movie Selection */}
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Chọn phim:</label>
            <select 
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              value={selectedMovieId || ""}
              onChange={(e) => setSelectedMovieId(e.target.value ? Number(e.target.value) : null)}
            >
              <option value="">Tất cả phim</option>
              {movies.map(movie => (
                <option key={movie.id} value={movie.id}>{movie.title}</option>
              ))}
            </select>
          </div>
          
          {/* Date Selection */}
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Chọn ngày:</label>
            <div className="flex space-x-2 overflow-x-auto py-1">
              {dates.map((date, index) => (
                <button
                  key={date.value}
                  className={`whitespace-nowrap px-3 py-2 rounded-full text-sm ${
                    date.value === selectedDate
                      ? "bg-red-600 text-white"
                      : "bg-gray-100 text-gray-800"
                  }`}
                  onClick={() => setSelectedDate(date.value)}
                >
                  {index === 0 ? "Hôm nay" : date.display}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Results */}
      <div>
        {isLoading ? (
          <div className="text-center py-10">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-red-500 border-t-transparent"></div>
            <p className="mt-2 text-gray-600">Đang tìm lịch chiếu...</p>
          </div>
        ) : showtimes.length > 0 ? (
          <div className="space-y-6">
            {selectedMovieId && !selectedCinemaId ? (
              // Group by cinema when movie is selected
              showtimes.map(showtime => (
                <div key={showtime.cinemaId} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{showtime.cinemaName}</h3>
                      <p className="text-gray-600">{new Date(showtime.date).toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                    <Link to={`/cinemas/${showtime.cinemaId}`} className="text-blue-600 hover:text-blue-800">
                      Chi tiết rạp
                    </Link>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3">{showtime.movieTitle}</h4>
                    <div className="flex flex-wrap gap-2">
                      {showtime.times.map((time, i) => (
                        <Link
                          key={i}
                          to={`/booking?cinemaId=${showtime.cinemaId}&movieId=${showtime.movieId}&date=${showtime.date}&time=${time}`}
                          className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded hover:bg-red-100"
                        >
                          {time}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            ) : selectedCinemaId && !selectedMovieId ? (
              // Group by movie when cinema is selected
              showtimes.map(showtime => (
                <div key={showtime.movieId} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{showtime.movieTitle}</h3>
                      <p className="text-gray-600">{showtime.cinemaName} • {new Date(showtime.date).toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                    <Link to={`/movies/${showtime.movieId}`} className="text-blue-600 hover:text-blue-800">
                      Chi tiết phim
                    </Link>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {showtime.times.map((time, i) => (
                      <Link
                        key={i}
                        to={`/booking?cinemaId=${showtime.cinemaId}&movieId=${showtime.movieId}&date=${showtime.date}&time=${time}`}
                        className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded hover:bg-red-100"
                      >
                        {time}
                      </Link>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              // Default view when both or neither are selected
              showtimes.map((showtime, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{showtime.movieTitle}</h3>
                      <p className="text-gray-600">{showtime.cinemaName} • {new Date(showtime.date).toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                    <div className="space-x-4">
                      <Link to={`/movies/${showtime.movieId}`} className="text-blue-600 hover:text-blue-800">
                        Chi tiết phim
                      </Link>
                      <Link to={`/cinemas/${showtime.cinemaId}`} className="text-blue-600 hover:text-blue-800">
                        Chi tiết rạp
                      </Link>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {showtime.times.map((time, i) => (
                      <Link
                        key={i}
                        to={`/booking?cinemaId=${showtime.cinemaId}&movieId=${showtime.movieId}&date=${showtime.date}&time=${time}`}
                        className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded hover:bg-red-100"
                      >
                        {time}
                      </Link>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          selectedCinemaId || selectedMovieId || selectedDate ? (
            <div className="text-center py-10 bg-white rounded-lg shadow">
              <p className="text-gray-500 text-lg">Không tìm thấy lịch chiếu phù hợp với tiêu chí đã chọn.</p>
              <p className="mt-2 text-gray-500">Vui lòng thử lại với tiêu chí khác.</p>
            </div>
          ) : null
        )}
      </div>
    </div>
  );
};

export default Calendar;
