import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1>Memory Card Game</h1>
    <h6>Click every picture once to get score. When a picture get click twice, game over</h6>
    
    <App />
  </StrictMode>,
)
