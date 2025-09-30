import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import authService from '../services/auth.service';

const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Actions
      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.login(email, password);
          const { user, token } = response.data;
          
          // Save token to localStorage as well
          authService.saveAuth({ user, token });
          
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          
          return { success: true };
        } catch (error) {
          set({
            isLoading: false,
            error: error.response?.data?.message || 'Đăng nhập thất bại',
          });
          return { success: false, error: error.response?.data?.message || 'Đăng nhập thất bại' };
        }
      },

      register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.register(userData);
          
          set({
            isLoading: false,
            error: null,
          });
          
          return { success: true, message: 'Đăng ký thành công' };
        } catch (error) {
          set({
            isLoading: false,
            error: error.response?.data?.message || 'Đăng ký thất bại',
          });
          return { success: false, error: error.response?.data?.message || 'Đăng ký thất bại' };
        }
      },

      logout: () => {
        authService.logout();
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          error: null,
        });
      },

      checkAuthState: async () => {
        // Nếu đang loading, không kiểm tra lại
        if (get().isLoading) {
          console.log('Auth check already in progress, skipping');
          return;
        }
        
        const token = localStorage.getItem('token');
        if (!token) {
          console.log('No token found, skipping auth check');
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
          return false;
        }
        
        set({ isLoading: true });
        console.log('Checking auth state...');
        
        try {
          const response = await authService.getCurrentUser();
          
          if (response.data) {
            console.log('Auth check successful:', response.data);
            set({
              user: response.data,
              isAuthenticated: true,
              isLoading: false,
            });
            return true;
          } else {
            console.log('Auth check failed: No user data in response');
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false,
            });
            return false;
          }
        } catch (error) {
          console.error('Failed to check auth state:', error);
          
          // Xóa token không hợp lệ
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
          return false;
        }
      },

      updateProfile: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.updateProfile(userData);
          set({
            user: response.data,
            isLoading: false,
            error: null,
          });
          return { success: true, message: 'Cập nhật thông tin thành công' };
        } catch (error) {
          set({
            isLoading: false,
            error: error.response?.data?.message || 'Cập nhật thông tin thất bại',
          });
          return { success: false, error: error.response?.data?.message || 'Cập nhật thông tin thất bại' };
        }
      },

      changePassword: async (passwordData) => {
        set({ isLoading: true, error: null });
        try {
          await authService.changePassword(passwordData);
          set({
            isLoading: false,
            error: null,
          });
          return { success: true, message: 'Đổi mật khẩu thành công' };
        } catch (error) {
          set({
            isLoading: false,
            error: error.response?.data?.message || 'Đổi mật khẩu thất bại',
          });
          return { success: false, error: error.response?.data?.message || 'Đổi mật khẩu thất bại' };
        }
      },
    }),
    {
      name: 'auth-storage', // name of the item in localStorage
      getStorage: () => localStorage, // Use localStorage
    }
  )
);

export default useAuthStore;
