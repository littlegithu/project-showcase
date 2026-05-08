import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App.jsx';   // or './App' if you keep .js extension

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);