import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Edit3, Trash2, Play, BookOpen, PenTool, FileText, Gamepad2, Volume2 } from 'lucide-react';
import { studySetsApi } from '../services/api';
import toast from 'react-hot-toast';

const StudySetPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [studySet, setStudySet] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudySet = async () => {
      try {
        const response = await studySetsApi.getById(id);
        setStudySet(response.data.data);
      } catch (error) {
        console.error('Error fetching study set:', error);
        toast.error('Failed to load study set');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchStudySet();
    }
  }, [id, navigate]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this study set? This action cannot be undone.')) {
      return;
    }

    try {
      await studySetsApi.delete(id);
      toast.success('Study set deleted successfully');
      navigate('/');
    } catch (error) {
      console.error('Error deleting study set:', error);
      toast.error('Failed to delete study set');
    }
  };

  if (loading) {
    return (
      <div className="page">
        <div className="container">
          <div className="loading-placeholder loading-title" style={{ width: '60%', height: '40px' }}></div>
          <div className="loading-placeholder loading-description" style={{ width: '80%', height: '20px', margin: '16px 0' }}></div>
          <div className="study-modes-grid" style={{ marginTop: '40px' }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="study-mode-card loading">
                <div className="loading-placeholder" style={{ width: '40px', height: '40px', borderRadius: '8px' }}></div>
                <div className="loading-placeholder" style={{ width: '80%', height: '20px' }}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!studySet) {
    return (
      <div className="page">
        <div className="container">
          <div className="error-message">
            <h2>Study set not found</h2>
            <p>The study set you're looking for doesn't exist.</p>
            <Link to="/" className="btn btn-primary">Go Home</Link>
          </div>
        </div>
      </div>
    );
  }

  const studyModes = [
    { 
      name: 'Flashcards', 
      description: 'Review terms and definitions', 
      icon: <BookOpen />, 
      path: 'flashcards',
      color: '#4f46e5'
    },
    { 
      name: 'Learn', 
      description: 'Adaptive learning mode', 
      icon: <Play />, 
      path: 'learn',
      color: '#059669'
    },
    { 
      name: 'Write', 
      description: 'Type what you remember', 
      icon: <PenTool />, 
      path: 'write',
      color: '#dc2626'
    },
    { 
      name: 'Test', 
      description: 'Take a practice test', 
      icon: <FileText />, 
      path: 'test',
      color: '#7c2d12'
    },
    { 
      name: 'Match', 
      description: 'Match terms and definitions', 
      icon: <Gamepad2 />, 
      path: 'match',
      color: '#9333ea'
    },
    { 
      name: 'Spell', 
      description: 'Listen and spell', 
      icon: <Volume2 />, 
      path: 'spell',
      color: '#0891b2'
    }
  ];

  return (
    <div className="page">
      <div className="container">
        {/* Study Set Header */}
        <div className="study-set-header">
          <div className="set-info">
            <h1>{studySet.title}</h1>
            <p className="set-description">{studySet.description}</p>
            <div className="set-metadata">
              <span className="subject-tag">{studySet.subject}</span>
              <span className="card-count">{studySet.cards?.length || 0} terms</span>
              <span className="creator-info">
                Created by {studySet.creator?.firstName} {studySet.creator?.lastName}
              </span>
            </div>
          </div>
          
          <div className="set-actions">
            <Link to={`/sets/${id}/edit`} className="action-btn edit-btn">
              <Edit3 size={16} />
              Edit
            </Link>
            <button onClick={handleDelete} className="action-btn delete-btn">
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        </div>

        {/* Study Modes */}
        <div className="study-modes-section">
          <h2>Choose a study mode</h2>
          <div className="study-modes-grid">
            {studyModes.map((mode) => (
              <Link 
                key={mode.path} 
                to={`/sets/${id}/${mode.path}`} 
                className="study-mode-card"
                style={{ '--mode-color': mode.color }}
              >
                <div className="mode-icon" style={{ color: mode.color }}>
                  {mode.icon}
                </div>
                <div className="mode-content">
                  <h3>{mode.name}</h3>
                  <p>{mode.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Preview Cards */}
        <div className="cards-preview-section">
          <h2>Terms in this set ({studySet.cards?.length || 0})</h2>
          <div className="cards-preview">
            {studySet.cards?.slice(0, 6).map((card, index) => (
              <div key={card.id} className="preview-card">
                <div className="card-term">{card.term}</div>
                <div className="card-definition">{card.definition}</div>
              </div>
            ))}
            {studySet.cards?.length > 6 && (
              <div className="more-cards-indicator">
                +{studySet.cards.length - 6} more terms
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudySetPage;
