import React, { useEffect, useState } from 'react';
import useAuthStore from '../store/authStore';

const AuthProvider = ({ children }) => {
  const { checkAuthState } = useAuthStore();
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    // Kiểm tra trạng thái xác thực chỉ khi có token trong localStorage
    const token = localStorage.getItem('token');
    console.log('AuthProvider: Checking auth with token:', token ? 'exists' : 'not found');
    
    const checkAuth = async () => {
      try {
        if (token) {
          await checkAuthState();
        } else {
          // Nếu không có token, đặt trạng thái chưa xác thực
          useAuthStore.setState({ 
            isAuthenticated: false, 
            isLoading: false,
            user: null 
          });
        }
      } catch (error) {
        console.error('AuthProvider: Error checking auth state:', error);
      } finally {
        setAuthChecked(true);
      }
    };
    
    checkAuth();
    // Không đưa authChecked vào dependency để tránh vòng lặp vô hạn
  }, [checkAuthState]); // Chỉ phụ thuộc vào checkAuthState

  // Khi chưa kiểm tra xong, có thể hiển thị loading spinner
  if (!authChecked) {
    return <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
    </div>;
  }

  return <>{children}</>;
};

export default AuthProvider;
