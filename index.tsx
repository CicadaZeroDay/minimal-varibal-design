import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './src/index.css';
import './src/marketing.css';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Could not find root element to mount to');

const app = <StrictMode><App /></StrictMode>;

if (rootElement.dataset.prerendered === window.location.pathname) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
