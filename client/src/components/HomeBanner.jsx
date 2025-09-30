import React, { useState, useEffect } from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Link } from 'react-router-dom';

const HomeBanner = () => {
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    // Đọc dữ liệu banner từ localStorage
    const storedBanners = localStorage.getItem('banners');
    
    if (storedBanners) {
      try {
        // Parse và lọc chỉ những banner đang active
        const parsedBanners = JSON.parse(storedBanners);
        const activeBanners = parsedBanners
          .filter(banner => banner.active)
          .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
        
        setBanners(activeBanners);
      } catch (error) {
        console.error('Error parsing banners from localStorage:', error);
        // Sử dụng banner mặc định nếu có lỗi
        setBanners(getDefaultBanners());
      }
    } else {
      // Sử dụng banner mặc định nếu không có dữ liệu
      setBanners(getDefaultBanners());
    }
  }, []);

  // Hàm trả về banner mặc định
  const getDefaultBanners = () => [
    {
      id: 1,
      title: "Bom Tấn Mùa Hè 2025",
      description: "Đặt vé ngay hôm nay để xem những bộ phim bom tấn mới nhất",
      imageUrl: "https://via.placeholder.com/1200x500?text=Summer+Blockbusters",
      buttonText: "Đặt vé ngay",
      buttonLink: "/search?status=now_showing"
    },
    {
      id: 2,
      title: "Khuyến Mãi Đặc Biệt",
      description: "Giảm 30% cho tất cả các suất chiếu vào thứ 3 hàng tuần",
      imageUrl: "https://via.placeholder.com/1200x500?text=Special+Promotion",
      buttonText: "Xem chi tiết",
      buttonLink: "/search?status=now_showing"
    },
    {
      id: 3,
      title: "Phim Sắp Ra Mắt",
      description: "Những tựa phim bom tấn sẽ công chiếu trong tháng tới",
      imageUrl: "https://via.placeholder.com/1200x500?text=Coming+Soon",
      buttonText: "Khám phá ngay",
      buttonLink: "/search?status=coming_soon"
    }
  ];

  return (
    <div className="relative banner-container">
      <Carousel
        autoPlay
        infiniteLoop
        showStatus={false}
        showThumbs={false}
        interval={5000}
        className="rounded-lg overflow-hidden shadow-xl"
      >
        {banners.map((banner) => (
          <div key={banner.id} className="relative h-[500px]">
            <img
              src={banner.imageUrl}
              alt={banner.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end items-start p-8 text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{banner.title}</h2>
              {banner.description && (
                <p className="text-lg text-white mb-4 max-w-2xl">{banner.description}</p>
              )}
              {banner.buttonText && banner.buttonLink && (
                <Link
                  to={banner.buttonLink}
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md font-medium transition-colors"
                >
                  {banner.buttonText}
                </Link>
              )}
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default HomeBanner;
