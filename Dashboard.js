import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useForm } from 'react-hook-form';
import { LogOut, User, Mail, Calendar, Shield, Edit3, Save, X } from 'lucide-react';

const Dashboard = () => {
  const { user, logout, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      full_name: user?.full_name || '',
      username: user?.username || ''
    }
  });

  const handleEdit = () => {
    setIsEditing(true);
    reset({
      full_name: user?.full_name || '',
      username: user?.username || ''
    });
  };

  const handleCancel = () => {
    setIsEditing(false);
    reset();
  };

  const onSubmit = async (data) => {
    setLoading(true);
    const result = await updateUser(data);
    setLoading(false);
    
    if (result.success) {
      setIsEditing(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="container">
          <nav className="dashboard-nav">
            <div className="dashboard-logo">Login System</div>
            <div className="dashboard-user">
              <div className="user-avatar">
                {user?.avatar_url ? (
                  <img 
                    src={user.avatar_url} 
                    alt={user.full_name || user.username}
                    style={{ width: '100%', height: '100%', borderRadius: '50%' }}
                  />
                ) : (
                  getInitials(user?.full_name || user?.username)
                )}
              </div>
              <span>{user?.full_name || user?.username}</span>
              <button onClick={logout} className="btn btn-danger">
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="container">
          <div className="welcome-card card">
            <div className="welcome-header" style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '24px'
            }}>
              <div>
                <h1 className="welcome-title">
                  Welcome back, {user?.full_name || user?.username}!
                </h1>
                <p className="welcome-subtitle">
                  Here's your account information and settings.
                </p>
              </div>
              {!isEditing && (
                <button onClick={handleEdit} className="btn btn-secondary">
                  <Edit3 size={16} />
                  Edit Profile
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-input"
                    {...register('full_name', {
                      required: 'Full name is required',
                      minLength: {
                        value: 2,
                        message: 'Full name must be at least 2 characters'
                      }
                    })}
                  />
                  {errors.full_name && (
                    <div className="form-error">{errors.full_name.message}</div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    className="form-input"
                    {...register('username', {
                      required: 'Username is required',
                      minLength: {
                        value: 3,
                        message: 'Username must be at least 3 characters'
                      },
                      pattern: {
                        value: /^[a-zA-Z0-9_]+$/,
                        message: 'Username can only contain letters, numbers, and underscores'
                      }
                    })}
                  />
                  {errors.username && (
                    <div className="form-error">{errors.username.message}</div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    <Save size={16} />
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="btn btn-secondary"
                  >
                    <X size={16} />
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="user-info">
                <div className="info-item">
                  <div className="info-label">
                    <User size={16} style={{ marginRight: '8px' }} />
                    Full Name
                  </div>
                  <div className="info-value">{user?.full_name || 'Not provided'}</div>
                </div>

                <div className="info-item">
                  <div className="info-label">
                    <User size={16} style={{ marginRight: '8px' }} />
                    Username
                  </div>
                  <div className="info-value">@{user?.username}</div>
                </div>

                <div className="info-item">
                  <div className="info-label">
                    <Mail size={16} style={{ marginRight: '8px' }} />
                    Email
                  </div>
                  <div className="info-value">{user?.email}</div>
                </div>

                <div className="info-item">
                  <div className="info-label">
                    <Shield size={16} style={{ marginRight: '8px' }} />
                    Role
                  </div>
                  <div className="info-value" style={{ 
                    textTransform: 'capitalize',
                    color: user?.role === 'admin' ? '#ef4444' : '#16a34a'
                  }}>
                    {user?.role}
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-label">
                    <Shield size={16} style={{ marginRight: '8px' }} />
                    Provider
                  </div>
                  <div className="info-value" style={{ textTransform: 'capitalize' }}>
                    {user?.provider}
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-label">
                    <Calendar size={16} style={{ marginRight: '8px' }} />
                    Member Since
                  </div>
                  <div className="info-value">
                    {user?.created_at ? formatDate(user.created_at) : 'Unknown'}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="card" style={{ marginBottom: '32px' }}>
            <h2 style={{ 
              fontSize: '20px', 
              fontWeight: '600', 
              color: '#1f2937',
              marginBottom: '16px'
            }}>
              Account Status
            </h2>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{
                padding: '12px 16px',
                borderRadius: '8px',
                background: user?.is_active ? '#f0fdf4' : '#fef2f2',
                border: `1px solid ${user?.is_active ? '#bbf7d0' : '#fecaca'}`,
                color: user?.is_active ? '#16a34a' : '#dc2626'
              }}>
                <strong>Status:</strong> {user?.is_active ? 'Active' : 'Inactive'}
              </div>
              <div style={{
                padding: '12px 16px',
                borderRadius: '8px',
                background: user?.is_verified ? '#f0fdf4' : '#fef2f2',
                border: `1px solid ${user?.is_verified ? '#bbf7d0' : '#fecaca'}`,
                color: user?.is_verified ? '#16a34a' : '#dc2626'
              }}>
                <strong>Verified:</strong> {user?.is_verified ? 'Yes' : 'No'}
              </div>
            </div>
          </div>

          <div className="card">
            <h2 style={{ 
              fontSize: '20px', 
              fontWeight: '600', 
              color: '#1f2937',
              marginBottom: '16px'
            }}>
              Security Information
            </h2>
            <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
              Your account is secured with industry-standard encryption. 
              {user?.provider === 'local' 
                ? ' Your password is hashed using bcrypt for maximum security.'
                : ` You signed in using ${user?.provider} OAuth, which provides secure authentication.`
              }
            </p>
            {user?.provider === 'local' && (
              <div style={{ 
                marginTop: '16px',
                padding: '12px',
                background: '#f8fafc',
                borderRadius: '8px',
                border: '1px solid #e1e5e9'
              }}>
                <strong>Password Security:</strong> Your password is stored using bcrypt hashing 
                with a salt, making it virtually impossible to reverse-engineer.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
