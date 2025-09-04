import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Quizlet Clone</h4>
          <p>Making learning accessible to everyone</p>
        </div>
        <div className="footer-section">
          <h4>Features</h4>
          <ul>
            <li><Link to="/library">Browse Sets</Link></li>
            <li><Link to="/create">Create Sets</Link></li>
            <li><Link to="/">Flashcards</Link></li>
            <li><Link to="/">Study Games</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Study Modes</h4>
          <ul>
            <li>Flashcards</li>
            <li>Learn Mode</li>
            <li>Write Mode</li>
            <li>Test Mode</li>
            <li>Match Game</li>
            <li>Spell Mode</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Demo App</h4>
          <ul>
            <li>Built with React</li>
            <li>Node.js Backend</li>
            <li>No Authentication</li>
            <li>Fake Demo Data</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Quizlet Clone. Made with ❤️ for learners everywhere.</p>
      </div>
    </footer>
  );
};

export default Footer;
