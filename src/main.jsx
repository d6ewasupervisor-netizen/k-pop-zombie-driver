import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';

// Hide loading screen once React loads
const loading = document.getElementById('loading');
if (loading) {
  setTimeout(() => {
    loading.style.display = 'none';
  }, 500);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
