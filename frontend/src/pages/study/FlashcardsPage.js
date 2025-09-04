import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw, Shuffle } from 'lucide-react';
import { studySetsApi } from '../../services/api';
import toast from 'react-hot-toast';

const FlashcardsPage = () => {
  const { id } = useParams();
  const [studySet, setStudySet] = useState(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showDefinition, setShowDefinition] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudySet = async () => {
      try {
        const response = await studySetsApi.getById(id);
        setStudySet(response.data.data);
      } catch (error) {
        console.error('Error fetching study set:', error);
        toast.error('Failed to load study set');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchStudySet();
    }
  }, [id]);

  const handleCardFlip = () => {
    setShowDefinition(!showDefinition);
  };

  const handleNextCard = () => {
    if (studySet && currentCardIndex < studySet.cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setShowDefinition(false);
    }
  };

  const handlePrevCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setShowDefinition(false);
    }
  };

  const handleRestart = () => {
    setCurrentCardIndex(0);
    setShowDefinition(false);
  };

  if (loading) {
    return (
      <div className="study-page">
        <div className="container">
          <div className="study-header">
            <div className="loading-placeholder" style={{ width: '200px', height: '24px' }}></div>
          </div>
          <div className="flashcard-container">
            <div className="flashcard large loading">
              <div className="loading-placeholder" style={{ width: '80%', height: '40px' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!studySet || !studySet.cards || studySet.cards.length === 0) {
    return (
      <div className="study-page">
        <div className="container">
          <div className="error-message">
            <h2>No cards available</h2>
            <p>This study set doesn't have any cards to study.</p>
            <Link to={`/sets/${id}`} className="btn btn-primary">
              <ArrowLeft size={16} />
              Back to Study Set
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentCard = studySet.cards[currentCardIndex];
  const progress = ((currentCardIndex + 1) / studySet.cards.length) * 100;

  return (
    <div className="study-page flashcards-page">
      <div className="container">
        {/* Study Header */}
        <div className="study-header">
          <Link to={`/sets/${id}`} className="back-link">
            <ArrowLeft size={16} />
            {studySet.title}
          </Link>
          
          <div className="study-controls">
            <button onClick={handleRestart} className="control-btn" title="Restart">
              <RotateCcw size={16} />
            </button>
            <button className="control-btn" title="Shuffle">
              <Shuffle size={16} />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>

        <div className="progress-text">
          {currentCardIndex + 1} of {studySet.cards.length}
        </div>

        {/* Flashcard */}
        <div className="flashcard-container">
          <div 
            className={`flashcard large ${showDefinition ? 'flipped' : ''}`}
            onClick={handleCardFlip}
          >
            <div className="flashcard-inner">
              <div className="flashcard-front">
                <div className="card-content">
                  <div className="card-label">Term</div>
                  <div className="card-text">{currentCard.term}</div>
                </div>
                <div className="flip-hint">Click to flip</div>
              </div>
              <div className="flashcard-back">
                <div className="card-content">
                  <div className="card-label">Definition</div>
                  <div className="card-text">{currentCard.definition}</div>
                </div>
                <div className="flip-hint">Click to flip back</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="card-navigation">
          <button 
            onClick={handlePrevCard}
            disabled={currentCardIndex === 0}
            className="nav-btn prev-btn"
          >
            Previous
          </button>
          
          <div className="card-indicator">
            {studySet.cards.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentCardIndex(index);
                  setShowDefinition(false);
                }}
                className={`indicator-dot ${index === currentCardIndex ? 'active' : ''}`}
              />
            ))}
          </div>
          
          <button 
            onClick={handleNextCard}
            disabled={currentCardIndex === studySet.cards.length - 1}
            className="nav-btn next-btn"
          >
            Next
          </button>
        </div>

        {/* Study Complete */}
        {currentCardIndex === studySet.cards.length - 1 && (
          <div className="study-complete">
            <h3>Great job! 🎉</h3>
            <p>You've reviewed all {studySet.cards.length} cards.</p>
            <div className="complete-actions">
              <button onClick={handleRestart} className="btn btn-secondary">
                Study Again
              </button>
              <Link to={`/sets/${id}`} className="btn btn-primary">
                Back to Study Set
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FlashcardsPage;
