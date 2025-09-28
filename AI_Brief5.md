# Phase 5: User Authentication & Roles

## Feature Overview
Phase 5 implements a comprehensive user authentication and role management system for the Palestinian Heritage blog platform. This establishes secure user accounts with JWT-based authentication, role-based access control (Regular User, Admin, Moderator), and complete user profile management to support future features like blog authoring and community interactions.

## Key Files & Architecture
**Backend**: `backend/heritage/models.py` (UserProfile, custom managers), `backend/heritage/views.py` (auth endpoints), `backend/heritage/serializers.py` (User/Auth serializers), `backend/heritage/urls.py` (auth routes), `backend/palestine_heritage/settings.py` (JWT config), `backend/heritage/admin.py` (customized admin interface).

**Frontend**: `frontend/src/store/slices/authSlice.js` (Redux auth state), `frontend/src/components/LoginForm.jsx` & `RegistrationForm.jsx` (auth UI), `frontend/src/components/PrivateRoute.jsx` (route protection), `frontend/src/pages/LoginPage.jsx`, `RegisterPage.jsx`, `ProfilePage.jsx` (auth pages), `frontend/src/App.jsx` (routing), `frontend/src/components/Header.jsx` (dynamic navbar).

## Current Progress & Next Steps
**Completed**: Backend infrastructure (JWT auth, UserProfile model, role groups), API endpoints (register/login/logout/profile), frontend UI (forms with validation, profile management), Redux state management (persistent auth, token refresh), UI integration (dynamic navbar, notifications, mobile-responsive design), and route protection.

**Next**: Subphase 7 - Testing & Security (unit/integration tests, security hardening, API documentation, penetration testing).