import React from "react";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-5xl font-bold text-red-600 mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Không tìm thấy trang</h2>
      <p className="text-gray-600">Trang bạn yêu cầu không tồn tại hoặc đã bị xóa.</p>
    </div>
  );
};

export default NotFound;
