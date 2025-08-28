import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Navbar from './assets/components/Navbar'
import './index.css'
// import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App /> */}

    <Navbar />

  </StrictMode>,
)
