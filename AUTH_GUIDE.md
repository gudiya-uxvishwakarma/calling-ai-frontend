# 🔐 Authentication System Guide

## Overview
Complete authentication system with Login, Signup, and protected routes for the AI Calling System.

---

## Features

### ✅ User Authentication
- **Sign Up**: Create new account with email and password
- **Login**: Secure login with JWT tokens
- **Logout**: Clear session and redirect to login
- **Protected Routes**: Automatic redirect to login for unauthorized access
- **Token Management**: JWT tokens stored in localStorage
- **Auto-logout**: Automatic logout on token expiration

### ✅ Security Features
- Password hashing with bcrypt (10 salt rounds)
- JWT token authentication
- Password strength indicator
- Password confirmation validation
- Secure password storage (never exposed in API responses)
- Token expiration (7 days)
- Protected API endpoints

### ✅ User Experience
- Beautiful gradient UI design
- Real-time form validation
- Password visibility toggle
- Password strength meter
- Error handling with clear messages
- Loading states
- Smooth animations

---

## Pages

### 1. Login Page (`/login`)
**Features:**
- Email and password fields
- Password visibility toggle
- Remember me functionality
- Error messages
- Link to signup page
- Demo credentials display

**Fields:**
- Email (required, valid email format)
- Password (required, minimum 6 characters)

### 2. Signup Page (`/signup`)
**Features:**
- Full name, email, and password fields
- Password confirmation
- Password strength indicator (Weak/Medium/Strong)
- Password match validation
- Real-time feedback
- Link to login page

**Fields:**
- Full Name (required)
- Email (required, valid email format, unique)
- Password (required, minimum 6 characters)
- Confirm Password (required, must match password)

**Password Strength:**
- 🔴 Weak: < 6 characters
- 🟡 Medium: 6-9 characters
- 🟢 Strong: 10+ characters

---

## Protected Routes

All routes except Home, Login, and Signup require authentication:

✅ **Public Routes:**
- `/` - Home page
- `/login` - Login page
- `/signup` - Signup page

🔒 **Protected Routes:**
- `/dashboard` - Dashboard
- `/campaign` - Campaign Setup
- `/live` - Live Monitoring
- `/logs` - Call Logs
- `/excel` - Excel Manager
- `/settings` - Settings

**Behavior:**
- Accessing protected route without token → Redirect to `/login`
- After login → Redirect to `/dashboard`
- After signup → Redirect to `/dashboard`

---

## Backend API

### Authentication Endpoints

#### 1. Sign Up
```
POST /api/auth/signup
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
Response: {
  "success": true,
  "message": "Account created successfully",
  "data": {
    "user": { ... },
    "token": "jwt_token_here"
  }
}
```

#### 2. Login
```
POST /api/auth/login
Body: {
  "email": "john@example.com",
  "password": "password123"
}
Response: {
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { ... },
    "token": "jwt_token_here"
  }
}
```

#### 3. Get Current User
```
GET /api/auth/me
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
Response: {
  "success": true,
  "data": { user object }
}
```

#### 4. Update Profile
```
PUT /api/auth/profile
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
Body: {
  "name": "New Name",
  "avatar": "avatar_url"
}
```

#### 5. Change Password
```
PUT /api/auth/change-password
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
Body: {
  "currentPassword": "old_password",
  "newPassword": "new_password"
}
```

#### 6. Logout
```
POST /api/auth/logout
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
```

---

## Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique, lowercase),
  password: String (required, hashed, min 6 chars),
  role: String (enum: ['user', 'admin'], default: 'user'),
  avatar: String (optional),
  isActive: Boolean (default: true),
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

**Methods:**
- `comparePassword(candidatePassword)` - Compare plain password with hashed
- `toJSON()` - Remove password from response

**Hooks:**
- Pre-save: Hash password before saving

---

## Frontend Implementation

### Token Storage
```javascript
// Save after login/signup
localStorage.setItem('token', token);
localStorage.setItem('user', JSON.stringify(user));

// Get token
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user'));

// Clear on logout
localStorage.removeItem('token');
localStorage.removeItem('user');
```

### Protected Route Component
```javascript
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
}
```

### API Interceptors
```javascript
// Add token to all requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear storage and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

---

## Navigation Updates

### User Menu (When Logged In)
- User avatar and name display
- Email display
- Logout button

### Guest Menu (When Not Logged In)
- Login button
- Sign Up button

**Behavior:**
- Navigation hidden on login/signup pages
- User info shown in top-right when authenticated
- Logout button clears session and redirects

---

## Security Best Practices

### Backend
✅ Password hashing with bcrypt (10 rounds)
✅ JWT tokens with expiration (7 days)
✅ Password never sent in responses
✅ Email uniqueness validation
✅ Password minimum length (6 characters)
✅ User active status check
✅ Last login tracking

### Frontend
✅ Token stored in localStorage
✅ Token sent in Authorization header
✅ Auto-redirect on 401 errors
✅ Protected routes with guards
✅ Password visibility toggle
✅ Client-side validation
✅ Error handling

### Recommendations
🔒 Use HTTPS in production
🔒 Add rate limiting for login attempts
🔒 Implement refresh tokens
🔒 Add email verification
🔒 Add password reset functionality
🔒 Add 2FA (Two-Factor Authentication)
🔒 Add session management
🔒 Add account lockout after failed attempts

---

## Error Handling

### Common Errors

#### Signup Errors
- "All fields are required" - Missing name, email, or password
- "Password must be at least 6 characters" - Password too short
- "Email already registered" - Email exists in database
- "Passwords do not match" - Confirmation doesn't match

#### Login Errors
- "Email and password are required" - Missing credentials
- "Invalid email or password" - Wrong credentials
- "Account is deactivated" - User account disabled

#### Token Errors
- "Access token required" - No token provided
- "Invalid or expired token" - Token invalid or expired
- "Invalid or inactive user" - User not found or inactive

---

## Usage Flow

### New User Registration
```
1. User visits /signup
2. Fills form (name, email, password, confirm)
3. Clicks "Sign Up"
4. Backend validates and creates user
5. Backend returns token
6. Frontend saves token and user data
7. Redirect to /dashboard
```

### Existing User Login
```
1. User visits /login
2. Enters email and password
3. Clicks "Login"
4. Backend validates credentials
5. Backend returns token
6. Frontend saves token and user data
7. Redirect to /dashboard
```

### Accessing Protected Route
```
1. User tries to access /dashboard
2. ProtectedRoute checks for token
3. If token exists → Show page
4. If no token → Redirect to /login
```

### Logout
```
1. User clicks "Logout" button
2. Frontend clears localStorage
3. Redirect to /login
```

---

## Testing

### Test Accounts
Create test accounts for different scenarios:

```javascript
// Admin User
{
  name: "Admin User",
  email: "admin@example.com",
  password: "admin123",
  role: "admin"
}

// Regular User
{
  name: "Test User",
  email: "test@example.com",
  password: "test123",
  role: "user"
}
```

### Test Cases

#### Signup Tests
- ✅ Valid signup with all fields
- ✅ Duplicate email rejection
- ✅ Password too short
- ✅ Passwords don't match
- ✅ Missing required fields
- ✅ Invalid email format

#### Login Tests
- ✅ Valid login
- ✅ Invalid email
- ✅ Invalid password
- ✅ Missing credentials
- ✅ Inactive account

#### Protected Routes Tests
- ✅ Access with valid token
- ✅ Redirect without token
- ✅ Redirect with expired token
- ✅ Redirect with invalid token

---

## Environment Variables

Add to `.env` file:

```env
# JWT Configuration
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRES_IN=7d

# MongoDB
MONGODB_URI=mongodb://localhost:27017/ai-calling

# Server
PORT=5000
```

**Important:** Change `JWT_SECRET` in production!

---

## File Structure

```
calling/
├── backend/
│   ├── models/
│   │   └── User.js              ✅ NEW - User model
│   ├── routes/
│   │   └── auth.js              ✅ NEW - Auth routes
│   └── server.js                ✅ UPDATED - Added auth routes
│
├── src/
│   ├── components/
│   │   ├── Login.jsx            ✅ NEW - Login page
│   │   └── Signup.jsx           ✅ NEW - Signup page
│   ├── services/
│   │   └── api.js               ✅ UPDATED - Added auth APIs
│   └── App.jsx                  ✅ UPDATED - Protected routes
│
└── AUTH_GUIDE.md                ✅ NEW - This file
```

---

## Future Enhancements

### Phase 1 (Recommended)
- [ ] Email verification
- [ ] Password reset via email
- [ ] Remember me functionality
- [ ] Social login (Google, Facebook)

### Phase 2 (Advanced)
- [ ] Two-Factor Authentication (2FA)
- [ ] Session management
- [ ] Account lockout after failed attempts
- [ ] Password history
- [ ] Security questions

### Phase 3 (Enterprise)
- [ ] Role-based access control (RBAC)
- [ ] Audit logs
- [ ] IP whitelisting
- [ ] Device management
- [ ] Single Sign-On (SSO)

---

## Troubleshooting

### Login Not Working
1. Check backend is running (port 5000)
2. Verify MongoDB is connected
3. Check credentials are correct
4. Look for errors in browser console
5. Check network tab for API response

### Token Not Persisting
1. Check localStorage in browser DevTools
2. Verify token is being saved after login
3. Check for localStorage quota issues
4. Try clearing browser cache

### Protected Routes Not Working
1. Verify token exists in localStorage
2. Check ProtectedRoute component
3. Look for 401 errors in network tab
4. Verify token is valid (not expired)

### Password Not Hashing
1. Check bcrypt is installed
2. Verify pre-save hook in User model
3. Check for errors in server logs
4. Test password comparison method

---

## Support

For authentication issues:
1. Check this guide first
2. Review error messages
3. Check browser console
4. Check server logs
5. Verify environment variables

---

**Last Updated**: 2024
**Version**: 1.0.0
**Status**: ✅ Production Ready
