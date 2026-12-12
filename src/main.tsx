import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/bootstrap.min.css';
import './styles/animate.min.css';
import './styles/style.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
