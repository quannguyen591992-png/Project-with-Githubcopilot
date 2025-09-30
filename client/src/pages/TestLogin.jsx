import React, { useState, useEffect } from 'react';
import { Button, Input, Form, message, Select, Space, Typography, Divider, Radio } from 'antd';
import axios from 'axios';
import api from '../services/api';
import AuthService from '../services/auth.service';

const { Option } = Select;
const { Text } = Typography;

const TestLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const [requestDetails, setRequestDetails] = useState(null);
  const [loginEndpoint, setLoginEndpoint] = useState('http://localhost:8080/auth/login');
  const [withCredentials, setWithCredentials] = useState(true);
  const [networkInfo, setNetworkInfo] = useState(null);
  const [fieldType, setFieldType] = useState('email'); // either 'email' or 'username'

  // Get network information on component mount
  useEffect(() => {
    const getNetworkInfo = async () => {
      try {
        // Test connection to backend
        const testUrl = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/health` : 'http://localhost:8081/api/health';
        
        try {
          const healthResponse = await axios.get(testUrl, { timeout: 2000 });
          setNetworkInfo({
            backendConnection: true,
            backendResponse: healthResponse.data,
            origin: window.location.origin,
            host: window.location.host,
            apiUrl: import.meta.env.VITE_API_URL || 'Not set'
          });
        } catch (err) {
          setNetworkInfo({
            backendConnection: false,
            backendError: err.message,
            origin: window.location.origin,
            host: window.location.host,
            apiUrl: import.meta.env.VITE_API_URL || 'Not set'
          });
        }
      } catch (err) {
        console.error('Error getting network info:', err);
      }
    };
    
    getNetworkInfo();
  }, []);

  const endpoints = [
    { label: 'localhost:8081/auth/login', value: 'http://localhost:8081/auth/login' },
    { label: 'localhost:8081/api/auth/login', value: 'http://localhost:8081/api/auth/login' },
    { label: 'Origin-relative: /auth/login', value: window.location.origin + '/auth/login' },
    { label: 'Origin-relative: /api/auth/login', value: window.location.origin + '/api/auth/login' },
    { label: 'Use api.js service', value: 'USE_API_SERVICE' }
  ];

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);
    setRequestDetails(null);
    
    try {
      // Prepare request payload based on fieldType (email or username)
      let requestData = {};
      if (fieldType === 'email') {
        requestData = { email, password };
      } else {
        requestData = { username: email, password };
      }
      
      // Use API service if selected, otherwise direct axios call
      if (loginEndpoint === 'USE_API_SERVICE') {
        console.log('Using api.js service for login');
        
        const requestConfig = {
          method: 'POST',
          url: '/auth/login',
          data: requestData,
          baseURL: import.meta.env.VITE_API_URL || '/api'
        };
        
        setRequestDetails({
          ...requestConfig,
          note: "Using configured api.js service with proper interceptors"
        });
        
        // Use AuthService login method which uses our api.js with interceptors
        const res = await AuthService.login(email, password);
        
        setResponse(res.data);
        message.success('Đăng nhập thành công!');
      } else {
        console.log(`Sending direct login request to: ${loginEndpoint}`);
        
        const requestConfig = {
          url: loginEndpoint,
          method: 'POST',
          data: requestData,
          headers: {
            'Content-Type': 'application/json'
          },
          withCredentials: withCredentials
        };
        
        setRequestDetails(requestConfig);
        
        const res = await axios(requestConfig);
        
        setResponse(res.data);
        message.success('Đăng nhập thành công!');
        
        // Lưu token vào localStorage
        if (res.data.token) {
          localStorage.setItem('token', res.data.token);
          localStorage.setItem('user', JSON.stringify(res.data.user || res.data));
        } else if (res.data.accessToken) {
          localStorage.setItem('token', res.data.accessToken);
          localStorage.setItem('user', JSON.stringify(res.data));
        }
      }
    } catch (err) {
      console.error('Direct login error:', err);
      setError({
        message: err.message,
        response: err.response?.data,
        status: err.response?.status,
        statusText: err.response?.statusText,
        headers: err.response?.headers
      });
      message.error('Đăng nhập thất bại: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const checkToken = () => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (token) {
      setResponse({
        token: token.substring(0, 15) + '...',
        user: user ? JSON.parse(user) : null,
        isAuthenticated: AuthService.isAuthenticated()
      });
      message.info('Token found in localStorage');
    } else {
      setError({ message: 'No token found in localStorage' });
      message.warning('No token found');
    }
  };
  
  const clearToken = () => {
    AuthService.logout();
    message.success('Token cleared from localStorage');
    setResponse({ message: 'Token and user data cleared from localStorage' });
  };
  
  const testBackendConnection = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);
    
    try {
      // If using API service, use the configured base URL
      let healthEndpoint;
      if (loginEndpoint === 'USE_API_SERVICE') {
        healthEndpoint = `${import.meta.env.VITE_API_URL || '/api'}/health`;
      } else {
        healthEndpoint = loginEndpoint.replace('/auth/login', '/api/health').replace('/api/auth/login', '/api/health');
      }
      
      // Try using api service first
      try {
        const apiRes = await api.get('/health');
        setResponse({
          message: 'Backend connection successful using api service',
          endpoint: `${api.defaults.baseURL}/health`,
          data: apiRes.data
        });
        message.success('Kết nối tới backend thành công với api service!');
      } catch (apiErr) {
        // Fall back to direct axios call
        const res = await axios.get(healthEndpoint, { timeout: 3000 });
        setResponse({
          message: 'Backend connection successful with direct axios',
          endpoint: healthEndpoint,
          data: res.data
        });
        message.success('Kết nối tới backend thành công với direct axios!');
      }
    } catch (err) {
      setError({
        message: 'Backend connection failed',
        error: err.message,
        response: err.response?.data
      });
      message.error('Kết nối tới backend thất bại: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-2">Test Login Trực Tiếp</h1>
      <Text type="secondary" className="block mb-4">
        Công cụ chẩn đoán để kiểm tra API đăng nhập trực tiếp
      </Text>
      
      <Divider orientation="left">Cấu hình kết nối</Divider>
      
      {networkInfo && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg text-sm">
          <div className="mb-2">
            <Text strong>Origin hiện tại:</Text> {networkInfo.origin}
          </div>
          <div className="mb-2">
            <Text strong>VITE_API_URL:</Text> {networkInfo.apiUrl}
          </div>
          <div className="mb-2">
            <Text strong>Kết nối backend:</Text>{' '}
            {networkInfo.backendConnection ? (
              <Text type="success">Thành công</Text>
            ) : (
              <Text type="danger">Thất bại ({networkInfo.backendError})</Text>
            )}
          </div>
        </div>
      )}
      
      <Form layout="vertical">
        <Form.Item label="API Endpoint">
          <Select 
            value={loginEndpoint}
            onChange={setLoginEndpoint}
            style={{ width: '100%' }}
          >
            {endpoints.map(endpoint => (
              <Option key={endpoint.value} value={endpoint.value}>
                {endpoint.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
        
        <Form.Item label="WithCredentials">
          <Select 
            value={withCredentials}
            onChange={setWithCredentials}
            style={{ width: '100%' }}
          >
            <Option value={true}>Bật (true)</Option>
            <Option value={false}>Tắt (false)</Option>
          </Select>
        </Form.Item>
        
        <Form.Item label="Field Type">
          <Radio.Group onChange={(e) => setFieldType(e.target.value)} value={fieldType}>
            <Radio value="email">Use 'email' field</Radio>
            <Radio value="username">Use 'username' field</Radio>
          </Radio.Group>
        </Form.Item>
        
        <Form.Item label={fieldType === 'email' ? 'Email' : 'Username'}>
          <Input 
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={fieldType === 'email' ? 'Nhập email' : 'Nhập username'}
          />
        </Form.Item>
        
        <Form.Item label="Mật khẩu">
          <Input.Password
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Nhập mật khẩu"
          />
        </Form.Item>
        
        <Space className="w-full mb-4">
          <Button 
            type="primary" 
            onClick={handleLogin} 
            loading={loading}
          >
            Đăng nhập trực tiếp
          </Button>
          
          <Button onClick={testBackendConnection}>
            Kiểm tra kết nối
          </Button>
          
          <Button onClick={checkToken}>
            Kiểm tra token
          </Button>
          
          <Button danger onClick={clearToken}>
            Xóa token
          </Button>
        </Space>
      </Form>
      
      {requestDetails && (
        <div className="mt-4">
          <h2 className="text-lg font-semibold">Chi tiết yêu cầu:</h2>
          <pre className="bg-gray-50 p-4 rounded mt-2 overflow-auto max-h-48 text-xs">
            {JSON.stringify(requestDetails, null, 2)}
          </pre>
        </div>
      )}
      
      {response && (
        <div className="mt-4">
          <h2 className="text-lg font-semibold">Kết quả thành công:</h2>
          <pre className="bg-gray-100 p-4 rounded mt-2 overflow-auto max-h-96">
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      )}
      
      {error && (
        <div className="mt-4">
          <h2 className="text-lg font-semibold text-red-500">Lỗi:</h2>
          <pre className="bg-red-50 p-4 rounded mt-2 overflow-auto max-h-96 text-red-600">
            {JSON.stringify(error, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default TestLogin;
