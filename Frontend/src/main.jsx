import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import ContextInfo from './context/ContextInfo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <ContextInfo>
    <App />
    </ContextInfo>
    </BrowserRouter>
  </StrictMode>,
)