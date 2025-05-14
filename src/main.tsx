import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/global.css"
import AuthRootPage from './features/auth/pages'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthRootPage />
  </StrictMode>,
)
