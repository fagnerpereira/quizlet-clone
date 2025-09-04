# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a full-stack Quizlet clone built with Node.js/Express backend and React frontend. The application allows users to create and study flashcard sets with various study modes including flashcards, learning with spaced repetition, writing practice, and interactive games.

## Quick Start Commands

```bash
# Install all dependencies (backend + frontend)
npm run install-all

# Set up environment
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Start development servers (both backend and frontend)
npm run dev

# Start only backend (port 5000)
npm run server

# Start only frontend (port 3000) 
npm run client

# Run tests
npm test

# Build for production
npm run build

# Start production server
npm start
```

## Architecture Overview

### System Architecture
```
┌─────────────────┐    HTTP/REST    ┌─────────────────┐    Mongoose    ┌─────────────────┐
│   React SPA     │ ──────────────> │  Express API    │ ────────────> │    MongoDB      │
│  (Frontend)     │                 │   (Backend)     │                │   (Database)    │
│                 │                 │                 │                │                 │
│ • Components    │                 │ • Routes        │                │ • Users         │
│ • Pages         │                 │ • Controllers   │                │ • StudySets     │
│ • Context/Redux │                 │ • Models        │                │ • Progress      │
│ • Utils         │                 │ • Middleware    │                │                 │
└─────────────────┘                 └─────────────────┘                └─────────────────┘
```

### Data Flow
1. **Authentication**: User registers/logs in → bcrypt hashes password → JWT token issued
2. **Study Sets**: User creates flashcard sets → Stored in MongoDB with creator reference
3. **Study Sessions**: User studies → Progress tracked with spaced repetition algorithm
4. **Real-time Updates**: Frontend polls API for updated data

### Key Models

**User Model** (`backend/models/User.js`):
- Comprehensive user profile with authentication
- Study statistics and preferences
- Premium features support
- Built-in bcrypt password hashing and JWT methods

**StudySet Model** (`backend/models/StudySet.js`):
- Flashcards with term/definition pairs
- Advanced features: spaced repetition, difficulty tracking
- Collaboration support with role-based access
- Rich analytics and performance tracking

## Environment Variables

Copy `.env.example` to `.env` and configure:

**Required:**
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `PORT` - Backend server port (default: 5000)

**Optional but Important:**
- `CLIENT_URL` - Frontend URL for CORS (default: http://localhost:3000)
- `NODE_ENV` - Environment mode
- `JWT_EXPIRE` - Token expiration (default: 7d)

**Feature-specific:**
- `EMAIL_*` - Email service configuration
- `GOOGLE_TRANSLATE_API_KEY` - Translation features
- `TEXT_TO_SPEECH_API_KEY` - Audio features
- `REDIS_URL` - Caching (if implemented)

## Development Workflow

### Backend Structure
```
backend/
├── server.js           # Main server entry point with middleware setup
├── models/            # Mongoose schemas (User.js, StudySet.js)
├── routes/            # Express route handlers (currently empty - to be implemented)
├── controllers/       # Request/response logic (currently empty)
└── middleware/        # Authentication, logging, etc. (currently empty)
```

**Current Status**: The backend has the server foundation and comprehensive models but needs route/controller implementation.

### Frontend Structure
```
frontend/
├── src/
│   ├── App.js         # Main app component with basic layout
│   ├── index.js       # React entry point
│   ├── components/    # Reusable UI components (to be created)
│   ├── pages/         # Page-level components (to be created)
│   ├── styles/        # CSS files (App.css exists)
│   └── utils/         # Helper functions (to be created)
└── public/
    └── index.html     # HTML template
```

**Current Status**: Basic React structure exists but needs component development.

## Common Development Patterns

### API Endpoint Structure (from server.js)
The server.js file outlines the planned API structure:
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login  
- `GET /api/auth/me` - Current user profile
- `GET/POST/PUT/DELETE /api/sets/*` - Study set CRUD operations
- `POST /api/progress` - Record study sessions
- `GET /api/progress/:setId` - Get progress data

### Model Methods Usage

**User Model**:
```javascript
// Authentication
const isMatch = await user.matchPassword(password);
await user.updateLastLogin();

// Premium check
const hasAccess = user.isPremiumActive();

// Find user by email or username
const user = await User.findByEmailOrUsername(identifier);
```

**StudySet Model**:
```javascript
// CRUD operations
studySet.addCard({ term: "Hello", definition: "Greeting" });
studySet.updateCard(cardId, { difficulty: 4 });
studySet.removeCard(cardId);

// Study session
studySet.recordStudySession({
  duration: 300, // seconds
  cardResults: [{ cardId, correct: true }]
});

// Access control
const access = studySet.canUserAccess(userId);
```

## Database Setup

**MongoDB Connection**: The server automatically connects to MongoDB on startup. If connection fails in development, it continues without database (useful for frontend-only development).

**Collections**:
- `users` - User accounts and profiles
- `studysets` - Flashcard sets with embedded cards
- Indexes are pre-configured for optimal query performance

## Testing Strategy

**Current Status**: Jest is configured in package.json but no tests exist yet.

**Planned Structure**:
- Backend: API endpoint tests using supertest
- Frontend: Component tests using React Testing Library  
- Integration: End-to-end user workflow tests

## Development Tools

- **nodemon**: Auto-restarts backend on file changes
- **concurrently**: Runs backend and frontend simultaneously
- **CORS**: Pre-configured for localhost development
- **Error Handling**: Global error handler with development stack traces

## Common Issues & Solutions

**Frontend not loading**: Ensure both backend and frontend are running via `npm run dev`

**Database connection failed**: Check MongoDB is running locally or update MONGODB_URI in .env

**CORS errors**: Verify CLIENT_URL in .env matches frontend URL

**JWT authentication issues**: Ensure JWT_SECRET is set in .env

## Development Priorities

Based on the current codebase state:

1. **Implement API routes** - Create route handlers in `backend/routes/`
2. **Build React components** - Create reusable UI components in `frontend/src/components/`
3. **Add authentication flow** - Connect frontend login/signup to backend API
4. **Implement study modes** - Build the core flashcard study functionality
5. **Add testing** - Create comprehensive test suites

## Useful Commands for Development

```bash
# Check if backend is running
curl http://localhost:5000/api/health

# View backend API documentation
curl http://localhost:5000/api

# Install frontend dependencies (if missing frontend package.json)
cd frontend && npx create-react-app . --template

# Database inspection (if MongoDB CLI installed)
mongosh mongodb://localhost:27017/quizlet-clone
```
