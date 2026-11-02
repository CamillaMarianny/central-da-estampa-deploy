import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// CSS do site
import './css/base/variable.css';
import './css/base/global.css';
import './css/components/header-footer.css';
import './css/pages/home.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
