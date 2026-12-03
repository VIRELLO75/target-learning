import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TargetApp from './TargetApp.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TargetApp />
  </StrictMode>,
)
