import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// React entry point.
// 1) Find the <div id="root"></div> in index.html
// 2) Mount the App component inside it
// 3) StrictMode helps catch common mistakes during development
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
