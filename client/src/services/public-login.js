import api from './api';

// Hàm thử đăng nhập qua endpoint /public/login
export const tryPublicLogin = async (email, password) => {
  console.log('Attempting login through /public/login for:', email);
  try {
    const response = await api.post('/public/login', { 
      email, 
      password 
    });
    return response.data;
  } catch (error) {
    console.error("Public login failed:", error);
    throw error;
  }
};

export default tryPublicLogin;
