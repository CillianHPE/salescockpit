import React from 'react';
import { createRoot } from 'react-dom/client';
import { Grommet } from 'grommet';
import { hpe } from 'grommet-theme-hpe';
import { App } from './App';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <Grommet theme={hpe} full>
    <App />
  </Grommet>,
);
