import React from 'react';
import { useSearchParams } from 'react-router-dom';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Search Results</h1>
          <p className="page-description">Results for "{query}"</p>
        </div>
        <div className="coming-soon">
          <h2>🚧 Coming Soon!</h2>
          <p>Search functionality is being built.</p>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
