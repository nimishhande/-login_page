import React, { useState } from 'react';
import { authAPI } from '../services/api';

const TestAPI = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const testBackend = async () => {
    setLoading(true);
    try {
      const response = await authAPI.get('/');
      setResult({ success: true, data: response.data });
    } catch (error) {
      setResult({ 
        success: false, 
        error: error.message,
        details: error.response?.data || 'No response data'
      });
    }
    setLoading(false);
  };

  const testSignup = async () => {
    setLoading(true);
    try {
      const response = await authAPI.post('/auth/signup', {
        email: 'test@example.com',
        username: 'testuser',
        full_name: 'Test User',
        password: 'testpassword123'
      });
      setResult({ success: true, data: response.data });
    } catch (error) {
      setResult({ 
        success: false, 
        error: error.message,
        details: error.response?.data || 'No response data',
        status: error.response?.status
      });
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>API Test</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={testBackend} 
          disabled={loading}
          style={{ marginRight: '10px', padding: '10px 20px' }}
        >
          Test Backend Connection
        </button>
        
        <button 
          onClick={testSignup} 
          disabled={loading}
          style={{ padding: '10px 20px' }}
        >
          Test Signup
        </button>
      </div>

      {loading && <p>Loading...</p>}
      
      {result && (
        <div style={{ 
          padding: '15px', 
          border: '1px solid #ccc', 
          borderRadius: '5px',
          backgroundColor: result.success ? '#d4edda' : '#f8d7da'
        }}>
          <h3>{result.success ? 'Success' : 'Error'}</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default TestAPI;
