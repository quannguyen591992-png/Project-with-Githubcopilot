import api from './api';

// Hàm để lấy CSRF token từ cookie
function getCsrfToken() {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; XSRF-TOKEN=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
}

// Add HeroService
const HeroService = {
  // Lấy thông tin hero hiện tại - endpoint công khai
  getHero: () => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    
    console.log('[HeroService] Getting hero:');
    console.log(' - Token:', token ? `${token.substring(0, 15)}...` : 'Missing');
    console.log(' - User role:', user?.role || 'Unknown');
    
    // Thêm thời gian hiện tại vào URL để tránh cache
    const timestamp = new Date().getTime();
    return api.get(`/hero?_t=${timestamp}`);
  },
  
  // Cập nhật hero - chỉ dành cho Admin
  updateHero: (formData) => {
    try {
      // Kiểm tra role trước khi gửi request
      const userStr = localStorage.getItem('user');
      const user = userStr ? JSON.parse(userStr) : null;
      
      if (user?.role !== 'ADMIN') {
        console.error('[HeroService] Cannot update hero: User is not an admin');
        return Promise.reject(new Error('Unauthorized: Admin role required'));
      }
      
      // Log chi tiết formData để debug
      const entries = Array.from(formData.entries()).reduce((acc, [key, value]) => {
        acc[key] = value instanceof File ? 
          `[File: ${value.name}, type: ${value.type}, size: ${value.size} bytes]` : 
          value;
        return acc;
      }, {});
      
      console.log('[HeroService] Updating hero with:', entries);
      
      // Thêm thời gian hiện tại vào URL để tránh cache
      const timestamp = new Date().getTime();
      
      // Sử dụng api instance với interceptors
      return api.put('/admin/hero', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
    } catch (error) {
      console.error('[HeroService] Error preparing hero update:', error);
      throw error;
    }
  }
};

// Export new service
export { HeroService };
