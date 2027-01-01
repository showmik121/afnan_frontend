import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { CatalogueProvider } from './data/catalogue.jsx';
import { SettingsProvider } from './data/settings.jsx';
import './styles/global.css';
import './styles/clean.css';
import './styles/fonts.css';
import './styles/theme.css';
import './styles/hero.css';
import './styles/nonavy.css';
import './styles/palette.css';
import './styles/mobile.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <SettingsProvider>
        <CatalogueProvider>
          <App />
        </CatalogueProvider>
      </SettingsProvider>
    </BrowserRouter>
  </React.StrictMode>
);
