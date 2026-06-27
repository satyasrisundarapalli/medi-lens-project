import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Imports the clean reset above
import App from './App'; // Imports our newly upgraded component

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
