import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studySetsApi } from '../services/api';
import toast from 'react-hot-toast';

const HomePage = () => {
  const [featuredSets, setFeaturedSets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedSets = async () => {
      try {
        const response = await studySetsApi.getAll({ sort: 'popular', limit: 6 });
        setFeaturedSets(response.data.data || []);
      } catch (error) {
        console.error('Error fetching featured sets:', error);
        toast.error('Failed to load featured study sets');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedSets();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h2>The easiest way to study and learn</h2>
            <p>Create flashcards, take quizzes, and study with games. Join millions of learners worldwide.</p>
            <div className="cta-buttons">
              <Link to="/create" className="btn btn-primary">Get started</Link>
              <Link to="/library" className="btn btn-secondary">Browse library</Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="flashcard-preview">
              <div className="flashcard">
                <div className="flashcard-front">
                  <h3>What is React?</h3>
                  <p className="flashcard-hint">Click to reveal answer</p>
                </div>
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

      {/* Featured Study Sets */}
      <section className="featured-sets-section">
        <div className="container">
          <div className="section-header">
            <h3>Popular study sets</h3>
            <Link to="/library" className="view-all-link">View all →</Link>
          </div>
          
          {loading ? (
            <div className="loading-grid">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="study-set-card loading">
                  <div className="loading-placeholder loading-title"></div>
                  <div className="loading-placeholder loading-description"></div>
                  <div className="loading-placeholder loading-stats"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="study-sets-grid">
              {featuredSets.map((set) => (
                <Link key={set.id} to={`/sets/${set.id}`} className="study-set-card">
                  <div className="set-header">
                    <h4>{set.title}</h4>
                    <span className="card-count">{set.cards?.length || 0} cards</span>
                  </div>
                  <p className="set-description">{set.description}</p>
                  <div className="set-meta">
                    <span className="subject-tag">{set.subject}</span>
                    <div className="set-stats">
                      <span>{set.stats?.studyCount || 0} studies</span>
                      <span>•</span>
                      <span>By {set.creator?.firstName} {set.creator?.lastName}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
