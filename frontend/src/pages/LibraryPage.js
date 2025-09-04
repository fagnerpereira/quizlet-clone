import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studySetsApi } from '../services/api';
import toast from 'react-hot-toast';

const LibraryPage = () => {
  const [studySets, setStudySets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    const fetchStudySets = async () => {
      try {
        const response = await studySetsApi.getAll({ sort: sortBy, limit: 50 });
        setStudySets(response.data.data || []);
      } catch (error) {
        console.error('Error fetching study sets:', error);
        toast.error('Failed to load study sets');
      } finally {
        setLoading(false);
      }
    };

    fetchStudySets();
  }, [sortBy]);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Study Set Library</h1>
          <p className="page-description">Browse and study from our collection of study sets</p>
        </div>

        <div className="library-controls">
          <div className="sort-controls">
            <label htmlFor="sort">Sort by: </label>
            <select 
              id="sort"
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
          <Link to="/create" className="btn btn-primary">
            Create New Set
          </Link>
        </div>

        {loading ? (
          <div className="loading-grid">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="study-set-card loading">
                <div className="loading-placeholder loading-title"></div>
                <div className="loading-placeholder loading-description"></div>
                <div className="loading-placeholder loading-stats"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="study-sets-grid">
            {studySets.length > 0 ? (
              studySets.map((set) => (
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
              ))
            ) : (
              <div className="empty-state">
                <h3>No study sets found</h3>
                <p>Be the first to create a study set!</p>
                <Link to="/create" className="btn btn-primary">Create Study Set</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LibraryPage;
