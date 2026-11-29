import React from 'react';
import ReactDOM from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import './index.css';
import App from './App';

// NOTE (speed round): the @tanstack/react-query QueryClientProvider used to
// wrap the app here, but nothing in the app calls useQuery/useMutation —
// it was 82KB of dead weight in the main bundle. Removed; the dependency
// stays in package.json (unimported, so it is not bundled).

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <>
    <App />
    <Analytics />
  </>
);
