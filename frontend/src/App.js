import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './styles/App.css';

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
import LibraryPage from './pages/LibraryPage';
import CreateSetPage from './pages/CreateSetPage';
import EditSetPage from './pages/EditSetPage';
import StudySetPage from './pages/StudySetPage';
import FlashcardsPage from './pages/study/FlashcardsPage';
import LearnPage from './pages/study/LearnPage';
import WritePage from './pages/study/WritePage';
import TestPage from './pages/study/TestPage';
import MatchPage from './pages/study/MatchPage';
import SpellPage from './pages/study/SpellPage';
import SearchPage from './pages/SearchPage';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/create" element={<CreateSetPage />} />
            <Route path="/sets/:id" element={<StudySetPage />} />
            <Route path="/sets/:id/edit" element={<EditSetPage />} />
            <Route path="/sets/:id/flashcards" element={<FlashcardsPage />} />
            <Route path="/sets/:id/learn" element={<LearnPage />} />
            <Route path="/sets/:id/write" element={<WritePage />} />
            <Route path="/sets/:id/test" element={<TestPage />} />
            <Route path="/sets/:id/match" element={<MatchPage />} />
            <Route path="/sets/:id/spell" element={<SpellPage />} />
          </Routes>
        </main>

        <Footer />
        
        {/* Toast notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              style: {
                background: '#10b981',
              },
            },
            error: {
              style: {
                background: '#ef4444',
              },
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App;
