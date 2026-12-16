import { startAnalytics } from './analytics';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import './index.css';
import './work.css';
import './studio.css';
import './pages.css';
import './showcase.css';

const node = document.getElementById('root')!;
// Keep direct visits to the host's .html aliases on the public route.
const renderedPath = node.dataset.path;
if (
  renderedPath &&
  renderedPath !== '/404' &&
  (location.pathname === renderedPath + '.html' ||
    location.pathname === (renderedPath === '/' ? '' : renderedPath) + '/index.html')
) {
  history.replaceState(history.state, '', renderedPath + location.search + location.hash);
}
const app = (
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
);
const path = location.pathname.replace(/\/+$/, '') || '/';
if (node.dataset.path === path && !new URLSearchParams(location.search).has('demo')) {
  hydrateRoot(node, app);
} else {
  createRoot(node).render(app);
}

startAnalytics();
