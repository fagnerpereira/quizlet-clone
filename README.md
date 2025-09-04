# Quizlet Clone

A full-featured flashcard study application inspired by Quizlet, built with modern web technologies.

## Features

### Core Functionality
- ✨ Create and manage flashcard sets
- 📚 Multiple study modes (Flashcards, Learn, Write, Spell, Test, Match)
- 👥 User authentication and profiles
- 🔍 Search and browse public study sets
- 📊 Progress tracking and statistics
- 🎯 Spaced repetition algorithm
- 📱 Responsive design for all devices

### Study Modes
- **Flashcards**: Classic flip-through cards
- **Learn**: Adaptive learning with multiple choice and written answers
- **Write**: Type the answer to each term
- **Spell**: Audio-based spelling practice
- **Test**: Generate practice tests with various question types
- **Match**: Drag-and-drop matching game

### Advanced Features
- 🏷️ Categories and tags
- 📈 Detailed progress analytics
- 🔄 Import/export functionality
- 🎨 Customizable themes
- 🔊 Text-to-speech integration
- 📝 Rich text support with images
- 👑 Premium features (if implemented)

## Technology Stack

### Frontend
- **Framework**: React.js with hooks
- **Styling**: CSS3 with CSS Modules or Styled Components
- **State Management**: Redux or Context API
- **Routing**: React Router
- **Build Tool**: Create React App or Vite

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

### Development Tools
- **Testing**: Jest and React Testing Library
- **Linting**: ESLint
- **Formatting**: Prettier
- **Version Control**: Git

## Project Structure

```
quizlet-clone/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── styles/          # CSS and styling files
│   │   └── utils/           # Utility functions
│   └── public/              # Static assets
├── backend/                 # Express.js backend API
│   ├── routes/              # API route handlers
│   ├── models/              # Database models
│   ├── middleware/          # Custom middleware
│   └── controllers/         # Request controllers
├── database/                # Database scripts and migrations
└── docs/                    # Documentation
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/quizlet-clone.git
   cd quizlet-clone
   ```

2. **Install dependencies for both frontend and backend**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration:
   ```
   MONGODB_URI=mongodb://localhost:27017/quizlet-clone
   JWT_SECRET=your-super-secret-jwt-key
   PORT=5000
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start both the backend (port 5000) and frontend (port 3000) servers.

### Usage

1. **Create an Account**: Sign up with your email and password
2. **Create Study Sets**: Add terms and definitions to create flashcard sets
3. **Study**: Choose from various study modes to learn your material
4. **Track Progress**: Monitor your learning progress with built-in analytics
5. **Share**: Make your study sets public for others to use

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile

### Study Sets
- `GET /api/sets` - Get all study sets
- `POST /api/sets` - Create new study set
- `GET /api/sets/:id` - Get specific study set
- `PUT /api/sets/:id` - Update study set
- `DELETE /api/sets/:id` - Delete study set

### Study Progress
- `POST /api/progress` - Record study session
- `GET /api/progress/:setId` - Get progress for a study set
- `GET /api/analytics/:userId` - Get user analytics

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Testing

Run the test suite:
```bash
npm test
```

## Deployment

### Production Build
```bash
npm run build
```

### Environment Setup
- Set up MongoDB production database
- Configure environment variables for production
- Deploy backend to your preferred platform (Heroku, AWS, etc.)
- Deploy frontend to CDN/static hosting (Netlify, Vercel, etc.)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Offline support with PWA
- [ ] Advanced analytics and insights
- [ ] AI-powered study recommendations
- [ ] Social features (study groups, sharing)
- [ ] Premium subscription model
- [ ] Integration with educational platforms

## Support

If you encounter any issues or have questions, please [open an issue](https://github.com/yourusername/quizlet-clone/issues) on GitHub.

---

Made with ❤️ for learners everywhere
