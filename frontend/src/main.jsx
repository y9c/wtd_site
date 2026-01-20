import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './i18n/config'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Suspense fallback={<div style={{ padding: '50px', textAlign: 'center', fontSize: '18px' }}>Loading...</div>}>
      <App />
    </Suspense>
  </StrictMode>,
)
