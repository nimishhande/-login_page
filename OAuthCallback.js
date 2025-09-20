import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const OAuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { socialLogin } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const handleOAuthCallback = async () => {
      try {
        const code = searchParams.get('code');
        const state = searchParams.get('state');
        const error = searchParams.get('error');

        if (error) {
          throw new Error(`OAuth error: ${error}`);
        }

        if (!code) {
          throw new Error('No authorization code received');
        }

        // Determine the provider from the URL or state
        const provider = window.location.pathname.includes('google') ? 'google' : 'github';
        
        // For now, we'll show a message that the OAuth flow needs to be completed
        // In a real implementation, you would exchange the code for an access token
        toast.success(`OAuth callback received for ${provider}. Code: ${code.substring(0, 10)}...`);
        
        // Redirect to dashboard or login
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);

      } catch (err) {
        console.error('OAuth callback error:', err);
        setError(err.message);
        toast.error(`OAuth error: ${err.message}`);
        
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      } finally {
        setLoading(false);
      }
    };

    handleOAuthCallback();
  }, [searchParams, navigate, socialLogin]);

  if (loading) {
    return (
      <div className="auth-container">
        <div className="auth-card card">
          <div className="auth-header">
            <h1 className="auth-title">Processing OAuth...</h1>
            <p className="auth-subtitle">Please wait while we complete your authentication</p>
          </div>
          <div className="loading">
            <div>Loading...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="auth-container">
        <div className="auth-card card">
          <div className="auth-header">
            <h1 className="auth-title">Authentication Error</h1>
            <p className="auth-subtitle">There was an error with your authentication</p>
          </div>
          <div className="error">
            {error}
          </div>
          <button 
            onClick={() => navigate('/login')} 
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '20px' }}
          >
            Return to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card card">
        <div className="auth-header">
          <h1 className="auth-title">Authentication Successful!</h1>
          <p className="auth-subtitle">Redirecting to dashboard...</p>
        </div>
      </div>
    </div>
  );
};

export default OAuthCallback;
