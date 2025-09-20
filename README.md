# Custom Login System with Social Authentication

A secure, full-stack authentication system built with FastAPI backend and React frontend, featuring email/password authentication and social login support.

## Features

### ✅ Core Requirements
- **Custom UI** - Modern, responsive design with no prebuilt login pages
- **Email/Password Authentication** - Secure signup, login, and logout with bcrypt password hashing
- **Social Login** - Support for Google and GitHub OAuth2 authentication
- **JWT Tokens** - Secure access and refresh token implementation
- **User Dashboard** - Display logged-in user details with profile editing
- **Database** - SQLAlchemy with PostgreSQL/SQLite support

### 🎁 Bonus Features
- **Refresh Tokens** - Automatic token refresh for seamless user experience
- **Role-based Access** - User roles (user/admin) with extensible permission system
- **Profile Management** - Users can update their profile information
- **Security Best Practices** - Password hashing, JWT validation, CORS protection

## Tech Stack

### Backend
- **FastAPI** - Modern, fast web framework for building APIs
- **SQLAlchemy** - SQL toolkit and ORM
- **PostgreSQL/SQLite** - Database support
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **OAuth2** - Social authentication

### Frontend
- **React 18** - Modern React with hooks
- **React Router** - Client-side routing
- **React Hook Form** - Form handling and validation
- **Axios** - HTTP client with interceptors
- **Lucide React** - Beautiful icons
- **React Hot Toast** - Notifications

## Project Structure

```
login/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py              # FastAPI application
│   │   ├── database.py          # Database configuration
│   │   ├── models.py            # SQLAlchemy models
│   │   ├── schemas.py           # Pydantic schemas
│   │   ├── auth.py              # Authentication utilities
│   │   └── social_auth.py       # OAuth2 providers
│   ├── requirements.txt         # Python dependencies
│   └── env.example             # Environment variables template
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js         # Login form component
│   │   │   ├── Signup.js        # Signup form component
│   │   │   ├── Dashboard.js     # User dashboard
│   │   │   └── ProtectedRoute.js # Route protection
│   │   ├── contexts/
│   │   │   └── AuthContext.js   # Authentication context
│   │   ├── services/
│   │   │   └── api.js           # API client configuration
│   │   ├── App.js               # Main app component
│   │   ├── index.js             # App entry point
│   │   └── index.css            # Global styles
│   └── package.json             # Node.js dependencies
└── README.md                    # This file
```

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL (optional, SQLite works for development)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables:**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/login_db
   SECRET_KEY=your-super-secret-key-change-in-production
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   REFRESH_TOKEN_EXPIRE_DAYS=7
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   GITHUB_CLIENT_ID=your-github-client-id
   GITHUB_CLIENT_SECRET=your-github-client-secret
   FRONTEND_URL=http://localhost:3000
   ```

5. **Run the backend:**
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

   The API will be available at `http://localhost:8000`
   API documentation at `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:3000`

## OAuth2 Setup

### Google OAuth2
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth2 credentials
5. Add authorized redirect URIs:
   - `http://localhost:3000/auth/callback` (development)
   - Your production domain (production)
6. Copy Client ID and Client Secret to your `.env` file

### GitHub OAuth2
1. Go to GitHub Settings > Developer settings > OAuth Apps
2. Create a new OAuth App
3. Set Authorization callback URL:
   - `http://localhost:3000/auth/callback` (development)
   - Your production domain (production)
4. Copy Client ID and Client Secret to your `.env` file

## API Endpoints

### Authentication
- `POST /auth/signup` - User registration
- `POST /auth/login` - User login
- `POST /auth/social-login` - Social authentication
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - User logout

### User Management
- `GET /auth/me` - Get current user info
- `PUT /auth/me` - Update user profile
- `GET /auth/providers` - Get available OAuth providers

## Security Features

### Password Security
- **bcrypt hashing** with salt rounds
- Minimum password length requirements
- Password confirmation validation

### JWT Security
- **Access tokens** with configurable expiration
- **Refresh tokens** for seamless re-authentication
- **Token revocation** on logout
- **Automatic token refresh** in frontend

### CORS Protection
- Configurable allowed origins
- Credential support for authenticated requests

### Input Validation
- **Pydantic schemas** for request validation
- **React Hook Form** with comprehensive validation
- **SQL injection protection** via SQLAlchemy ORM

## Usage Examples

### User Registration
```javascript
const signupData = {
  email: "user@example.com",
  username: "johndoe",
  full_name: "John Doe",
  password: "securepassword123"
};

const response = await fetch('/auth/signup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(signupData)
});
```

### User Login
```javascript
const loginData = {
  email: "user@example.com",
  password: "securepassword123"
};

const response = await fetch('/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(loginData)
});

const { access_token, refresh_token } = await response.json();
```

### Social Login
```javascript
const socialData = {
  provider: "google", // or "github"
  access_token: "oauth_access_token"
};

const response = await fetch('/auth/social-login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(socialData)
});
```

## Development

### Running Tests
```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

### Database Migrations
```bash
cd backend
alembic upgrade head
```

### Building for Production
```bash
# Frontend build
cd frontend
npm run build

# Backend deployment
cd backend
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Note:** Remember to change the default SECRET_KEY in production and use environment variables for all sensitive configuration.
