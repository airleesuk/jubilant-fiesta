
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Set initial language attribute
const savedLanguage = localStorage.getItem('language') || 'en';
document.documentElement.lang = savedLanguage;

const root = createRoot(document.getElementById("root")!);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
