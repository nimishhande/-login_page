import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('access_token'));
  const [refreshToken, setRefreshToken] = useState(localStorage.getItem('refresh_token'));

  // Set up axios interceptor for token refresh
  useEffect(() => {
    if (token) {
      authAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete authAPI.defaults.headers.common['Authorization'];
    }
  }, [token]);

  // Check if user is authenticated on app load
  useEffect(() => {
    const checkAuth = async () => {
      if (token) {
        try {
          const response = await authAPI.get('/auth/me');
          setUser(response.data);
        } catch (error) {
          // Token might be expired, try to refresh
          if (refreshToken) {
            try {
              const response = await authAPI.post('/auth/refresh', {
                refresh_token: refreshToken
              });
              const { access_token, refresh_token: new_refresh_token } = response.data;
              setToken(access_token);
              setRefreshToken(new_refresh_token);
              localStorage.setItem('access_token', access_token);
              localStorage.setItem('refresh_token', new_refresh_token);
              
              // Retry getting user info
              const userResponse = await authAPI.get('/auth/me');
              setUser(userResponse.data);
            } catch (refreshError) {
              // Refresh failed, clear tokens
              logout();
            }
          } else {
            logout();
          }
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, [token, refreshToken]);

  const login = async (email, password) => {
    try {
      const response = await authAPI.post('/auth/login', { email, password });
      const { access_token, refresh_token } = response.data;
      
      setToken(access_token);
      setRefreshToken(refresh_token);
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('refresh_token', refresh_token);
      
      // Get user info
      const userResponse = await authAPI.get('/auth/me');
      setUser(userResponse.data);
      
      toast.success('Login successful!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.detail || 'Login failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const signup = async (userData) => {
    try {
      await authAPI.post('/auth/signup', userData);
      toast.success('Account created successfully! Please login.');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.detail || 'Signup failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const socialLogin = async (provider, accessToken) => {
    try {
      const response = await authAPI.post('/auth/social-login', {
        provider,
        access_token: accessToken
      });
      const { access_token, refresh_token } = response.data;
      
      setToken(access_token);
      setRefreshToken(refresh_token);
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('refresh_token', refresh_token);
      
      // Get user info
      const userResponse = await authAPI.get('/auth/me');
      setUser(userResponse.data);
      
      toast.success('Login successful!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.detail || 'Social login failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const logout = async () => {
    try {
      if (token) {
        await authAPI.post('/auth/logout');
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      setToken(null);
      setRefreshToken(null);
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      delete authAPI.defaults.headers.common['Authorization'];
      toast.success('Logged out successfully');
    }
  };

  const updateUser = async (userData) => {
    try {
      const response = await authAPI.put('/auth/me', userData);
      setUser(response.data);
      toast.success('Profile updated successfully!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.detail || 'Update failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const value = {
    user,
    token,
    loading,
    login,
    signup,
    socialLogin,
    logout,
    updateUser,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
