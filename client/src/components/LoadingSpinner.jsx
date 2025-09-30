import React from "react";
import { FiFilm } from "react-icons/fi";

const LoadingSpinner = ({ size = "large", message = "Đang tải...", minimal = false }) => {
  const sizeClasses = {
    small: "w-6 h-6",
    medium: "w-8 h-8", 
    large: "w-12 h-12",
    xlarge: "w-16 h-16"
  };

  if (minimal) {
    return (
      <div className="flex justify-center items-center p-4">
        <div className={`animate-spin border-2 border-gray-300 border-t-cinema-primary rounded-full ${sizeClasses[size]}`}></div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen w-full bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="flex flex-col items-center space-y-6">
        {/* Professional Loading Animation */}
        <div className="relative">
          {/* Outer rotating ring */}
          <div className="w-20 h-20 border-4 border-gray-200 rounded-full animate-spin"></div>
          {/* Inner rotating ring */}
          <div className="absolute inset-0 w-20 h-20 border-4 border-cinema-primary border-t-transparent rounded-full animate-spin"></div>
          {/* Center icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 bg-gradient-cinema rounded-xl flex items-center justify-center">
              <FiFilm className="w-5 h-5 text-white animate-pulse" />
            </div>
          </div>
        </div>

        {/* Loading text with animation */}
        <div className="text-center space-y-2">
          <h3 className="text-xl font-bold text-gray-900 animate-pulse">{message}</h3>
          <div className="flex space-x-1 justify-center">
            <div className="w-2 h-2 bg-cinema-primary rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
            <div className="w-2 h-2 bg-cinema-primary rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
            <div className="w-2 h-2 bg-cinema-primary rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
          </div>
        </div>

        {/* Progress bar animation */}
        <div className="w-64 h-1 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-cinema rounded-full animate-pulse"></div>
        </div>

        <p className="text-sm text-gray-600 max-w-xs text-center">
          Chúng tôi đang chuẩn bị trải nghiệm tuyệt vời cho bạn...
        </p>
      </div>
    </div>
  );
};

// Alternative compact loading component
export const CompactLoader = ({ className = "" }) => (
  <div className={`inline-flex items-center space-x-2 ${className}`}>
    <div className="w-4 h-4 border-2 border-gray-300 border-t-cinema-primary rounded-full animate-spin"></div>
    <span className="text-sm text-gray-600">Đang tải...</span>
  </div>
);

// Button loading state
export const ButtonLoader = () => (
  <div className="flex items-center">
    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
    <span>Đang xử lý...</span>
  </div>
);

export default LoadingSpinner;
