import React, { useState } from "react";
import { Link } from "react-router-dom";

const Cinemas = () => {
  const [cinemas, setCinemas] = useState([
    {
      id: 1,
      name: "Cinema Star Quận 1",
      address: "123 Nguyễn Huệ, Quận 1, TP.HCM",
      image: "https://via.placeholder.com/500x300?text=Cinema+Star+Q1",
      city: "TP.HCM",
      facilities: ["IMAX", "4DX", "Dolby Atmos"],
      rooms: 8
    },
    {
      id: 2,
      name: "Cinema Star Quận 7",
      address: "456 Nguyễn Văn Linh, Quận 7, TP.HCM",
      image: "https://via.placeholder.com/500x300?text=Cinema+Star+Q7",
      city: "TP.HCM",
      facilities: ["Standard", "Dolby Atmos"],
      rooms: 5
    },
    {
      id: 3,
      name: "Cinema Star Hà Nội",
      address: "789 Láng Hạ, Đống Đa, Hà Nội",
      image: "https://via.placeholder.com/500x300?text=Cinema+Star+HN",
      city: "Hà Nội",
      facilities: ["IMAX", "Standard"],
      rooms: 6
    },
    {
      id: 4,
      name: "Cinema Star Đà Nẵng",
      address: "101 Trần Phú, Hải Châu, Đà Nẵng",
      image: "https://via.placeholder.com/500x300?text=Cinema+Star+DN",
      city: "Đà Nẵng",
      facilities: ["Standard", "4DX"],
      rooms: 4
    },
    {
      id: 5,
      name: "Cinema Star Nha Trang",
      address: "202 Trần Phú, Nha Trang, Khánh Hòa",
      image: "https://via.placeholder.com/500x300?text=Cinema+Star+NT",
      city: "Khánh Hòa",
      facilities: ["Standard"],
      rooms: 4
    }
  ]);

  // Unique list of cities
  const cities = [...new Set(cinemas.map(cinema => cinema.city))];
  const [selectedCity, setSelectedCity] = useState("all");
  
  // Filter cinemas by selected city
  const filteredCinemas = selectedCity === "all" 
    ? cinemas 
    : cinemas.filter(cinema => cinema.city === selectedCity);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Rạp Chiếu Phim</h1>
        <p className="text-gray-600">Chọn rạp chiếu phim để xem lịch chiếu và đặt vé</p>
      </div>
      
      {/* Filter by city */}
      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2">Lọc theo thành phố:</label>
        <div className="flex flex-wrap gap-2">
          <button 
            className={`px-4 py-2 rounded ${selectedCity === "all" ? "bg-red-600 text-white" : "bg-gray-200 text-gray-800"}`}
            onClick={() => setSelectedCity("all")}
          >
            Tất cả
          </button>
          {cities.map(city => (
            <button 
              key={city} 
              className={`px-4 py-2 rounded ${selectedCity === city ? "bg-red-600 text-white" : "bg-gray-200 text-gray-800"}`}
              onClick={() => setSelectedCity(city)}
            >
              {city}
            </button>
          ))}
        </div>
      </div>
      
      {/* Cinema list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCinemas.map(cinema => (
          <div key={cinema.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src={cinema.image} alt={cinema.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-bold mb-2">{cinema.name}</h2>
              <p className="text-gray-600 mb-3">{cinema.address}</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {cinema.facilities.map((facility, index) => (
                  <span key={index} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                    {facility}
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-600 mb-4">
                <span className="font-semibold">Số phòng chiếu:</span> {cinema.rooms}
              </p>
              <div className="flex space-x-2">
                <Link 
                  to={`/cinemas/${cinema.id}`} 
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex-grow text-center"
                >
                  Chi tiết rạp
                </Link>
                <Link 
                  to={`/calendar?cinema=${cinema.id}`} 
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex-grow text-center"
                >
                  Lịch chiếu
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredCinemas.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500 text-lg">Không tìm thấy rạp nào ở thành phố đã chọn</p>
        </div>
      )}
    </div>
  );
};

export default Cinemas;
