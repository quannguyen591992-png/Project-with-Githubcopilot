import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TestHealthEndpoint = () => {
  const [healthStatus, setHealthStatus] = useState('Checking...');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await axios.get('/api/health');
        setHealthStatus(`Server is up! Response: ${JSON.stringify(response.data)}`);
        setLoading(false);
      } catch (err) {
        console.error('Health check failed:', err);
        setError(err);
        setHealthStatus('Failed to connect to server');
        setLoading(false);
      }
    };

    checkHealth();
  }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>API Health Check</h1>
      
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <div style={{ color: 'red', padding: '10px', border: '1px solid red', borderRadius: '5px' }}>
          <p>{healthStatus}</p>
          <p>Error details: {error.message}</p>
          {error.response && (
            <pre>
              {JSON.stringify(error.response.data, null, 2)}
            </pre>
          )}
        </div>
      ) : (
        <div style={{ color: 'green', padding: '10px', border: '1px solid green', borderRadius: '5px' }}>
          <p>{healthStatus}</p>
        </div>
      )}
    </div>
  );
};

export default TestHealthEndpoint;
