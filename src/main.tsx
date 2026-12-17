import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

/* Self-hosted SIL OFL Arabic Font Families (2 families max: Readex Pro + IBM Plex Sans Arabic) */
import '@fontsource/readex-pro/500.css';
import '@fontsource/readex-pro/600.css';
import '@fontsource/readex-pro/700.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';

/* Self-hosted KaTeX CSS & Fonts */
import 'katex/dist/katex.min.css';
import './index.css';

import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
