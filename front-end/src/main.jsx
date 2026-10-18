import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// CSS do site
import './css/variable.css';
import './css/global.css';
import './css/componentes.css';
import './css/style.css';
import './css/adm.css';
import './css/media.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
