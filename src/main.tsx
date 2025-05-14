import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/global.css"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className='font-bold text-9xl'>Hello broer</div>
  </StrictMode>,
)
