import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { GoogleOAuthProvider } from '@react-oauth/google';

// Safely handle localStorage access errors (e.g., in strict mode or restricted environments)
try {
  const test = window.localStorage;
} catch (e) {
  console.warn("localStorage access denied, using in-memory fallback");
  const memoryStorage = new Map();
  Object.defineProperty(window, 'localStorage', {
    value: {
      getItem: (key) => memoryStorage.get(key) || null,
      setItem: (key, value) => memoryStorage.set(key, value),
      removeItem: (key) => memoryStorage.delete(key),
      clear: () => memoryStorage.clear(),
      key: (i) => Array.from(memoryStorage.keys())[i] || null,
      get length() { return memoryStorage.size; }
    },
    writable: true,
    configurable: true
  });
}

// NOTE: Replace with your actual Google Client ID from Google Cloud Console
const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com"; 

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
)