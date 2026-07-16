import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// 1. Correct Astryx CSS imports
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-matcha/theme.css';

// 2. Correct Theme Provider import
import { Theme } from '@astryxdesign/core/theme';
import { matchaTheme } from '@astryxdesign/theme-matcha/built';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Theme theme={matchaTheme}> 
      <App />
    </Theme>
  </React.StrictMode>,
);