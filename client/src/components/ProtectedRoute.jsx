import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import useAuthStore from "../store/authStore";

const ProtectedRoute = ({ allowedRoles = ["USER"] }) => {
  const { user, isAuthenticated, isLoading } = useAuthStore();
  
  console.log("ProtectedRoute:", { 
    isAuthenticated, 
    isLoading, 
    userExists: !!user, 
    userRole: user?.role 
  });
  
  // Nếu đang loading, hiển thị spinner
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }
  
  // Nếu không đăng nhập, chuyển hướng đến trang đăng nhập với redirect param
  if (!isAuthenticated) {
    const currentPath = window.location.pathname;
    return <Navigate to={`/login?redirect=${encodeURIComponent(currentPath)}`} replace />;
  }
  
  // Kiểm tra quyền - đảm bảo user không null trước khi kiểm tra role
  const hasRequiredRole = user && allowedRoles.includes(user.role);
  
  // Nếu không có quyền, chuyển hướng đến trang chính
  if (!hasRequiredRole) {
    return <Navigate to="/" replace />;
  }
  
  // Nếu đã đăng nhập và có quyền thích hợp, hiển thị route con
  return <Outlet />;
};

export default ProtectedRoute;
