import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router';
import App from './App.jsx';
import './styles/index.css';

// The embedded preview runs inside another page, so it keeps routes in memory.
const Router = import.meta.env.MODE === 'embedded' ? MemoryRouter : BrowserRouter;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
);
