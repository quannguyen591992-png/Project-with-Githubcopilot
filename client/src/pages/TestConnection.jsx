import React, { useState } from 'react';

const TestConnection = () => {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorDetails, setErrorDetails] = useState('');
  const [userData, setUserData] = useState({
    username: 'testuser' + Math.floor(Math.random() * 1000),
    email: 'test' + Math.floor(Math.random() * 1000) + '@example.com',
    password: 'Test@123',
    fullName: 'Test User',
    phone: '0123456789'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const testRegister = async () => {
    setLoading(true);
    setResult('');
    setErrorDetails('');
    
    try {
      console.log("Sending data:", JSON.stringify(userData));
      
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      console.log("Response status:", response.status);
      console.log("Response status text:", response.statusText);
      
      // Tạo chuỗi thông tin headers
      const headersText = [...response.headers.entries()]
        .map(([key, value]) => `${key}: ${value}`)
        .join('\\n');
      console.log("Response headers:", headersText);
      
      const data = await response.json();
      console.log("Response data:", data);
      
      setResult(JSON.stringify(data, null, 2));
      
      if (!response.ok) {
        setErrorDetails(`Status: ${response.status} ${response.statusText}\\nHeaders: ${headersText}`);
      }
    } catch (error) {
      console.error("Error:", error);
      setResult(`Error: ${error.message}`);
      setErrorDetails(`${error.stack}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '20px' }}>API Test Tool</h1>
      
      <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <h2 style={{ marginBottom: '10px', fontSize: '18px' }}>User Registration Data</h2>
        
        {Object.entries(userData).map(([key, value]) => (
          <div key={key} style={{ marginBottom: '10px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>{key}:</label>
            <input 
              type={key === 'password' ? 'password' : 'text'}
              name={key}
              value={value}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>
        ))}
      </div>
      
      <button 
        onClick={testRegister}
        disabled={loading}
        style={{ 
          padding: '10px 20px', 
          backgroundColor: loading ? '#ccc' : '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontSize: '16px',
          marginBottom: '20px'
        }}
      >
        {loading ? 'Testing...' : 'Test Register API'}
      </button>
      
      {result && (
        <div style={{ marginTop: '20px' }}>
          <h3>Result:</h3>
          <div style={{ padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '4px', overflow: 'auto' }}>
            <pre style={{ margin: 0 }}>{result}</pre>
          </div>
        </div>
      )}
      
      {errorDetails && (
        <div style={{ marginTop: '20px' }}>
          <h3 style={{ color: '#d32f2f' }}>Error Details:</h3>
          <div style={{ padding: '15px', backgroundColor: '#ffebee', borderRadius: '4px', overflow: 'auto', border: '1px solid #ffcdd2' }}>
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{errorDetails}</pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestConnection;
