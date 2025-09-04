import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Remove loading screen when React app starts
const loadingScreen = document.getElementById('loading-screen');
if (loadingScreen) {
  loadingScreen.remove();
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
