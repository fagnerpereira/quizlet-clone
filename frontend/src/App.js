import React from 'react';
import './styles/App.css';

// Component imports (to be created)
// import Header from './components/Header';
// import Footer from './components/Footer';
// import Router from './components/Router';

function App() {
  return (
    <div className="app">
      {/* Header Navigation */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <h1>Quizlet Clone</h1>
          </div>
          <nav className="nav-links">
            <a href="/" className="nav-link">Home</a>
            <a href="/create" className="nav-link">Create</a>
            <a href="/library" className="nav-link">Library</a>
            <a href="/login" className="nav-link login-btn">Log in</a>
            <a href="/signup" className="nav-link signup-btn">Sign up</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="hero-section">
          <div className="hero-content">
            <h2>The easiest way to study and learn</h2>
            <p>Create flashcards, take quizzes, and study with games. Join millions of learners worldwide.</p>
            <div className="cta-buttons">
              <button className="btn btn-primary">Get started</button>
              <button className="btn btn-secondary">Learn more</button>
            </div>
          </div>
          <div className="hero-image">
            <div className="flashcard-preview">
              <div className="flashcard">
                <div className="flashcard-front">
                  <h3>What is React?</h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <section className="features-section">
          <div className="container">
            <h3>Study with confidence</h3>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">📚</div>
                <h4>Flashcards</h4>
                <p>Create and study with digital flashcards</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🎯</div>
                <h4>Learn Mode</h4>
                <p>Adaptive learning with spaced repetition</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">✍️</div>
                <h4>Write Mode</h4>
                <p>Practice writing and spelling terms</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🎮</div>
                <h4>Games</h4>
                <p>Make learning fun with interactive games</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h4>Progress</h4>
                <p>Track your learning progress and stats</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">👥</div>
                <h4>Share</h4>
                <p>Study together with friends and classmates</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Quizlet Clone</h4>
            <p>Making learning accessible to everyone</p>
          </div>
          <div className="footer-section">
            <h4>Features</h4>
            <ul>
              <li><a href="/flashcards">Flashcards</a></li>
              <li><a href="/learn">Learn Mode</a></li>
              <li><a href="/games">Games</a></li>
              <li><a href="/progress">Progress</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="/help">Help Center</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/feedback">Feedback</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="/about">About</a></li>
              <li><a href="/privacy">Privacy</a></li>
              <li><a href="/terms">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Quizlet Clone. Made with ❤️ for learners everywhere.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
