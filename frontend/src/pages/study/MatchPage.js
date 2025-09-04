import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const MatchPage = () => {
  const { id } = useParams();
  return (
    <div className="study-page">
      <div className="container">
        <div className="study-header">
          <Link to={`/sets/${id}`} className="back-link">
            <ArrowLeft size={16} />
            Back to Study Set
          </Link>
        </div>
        <div className="coming-soon">
          <h2>🎮 Match Game</h2>
          <p>Match game mode coming soon!</p>
        </div>
      </div>
    </div>
  );
};

export default MatchPage;
