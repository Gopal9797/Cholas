import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { LocaleProvider } from './i18n/Locale'
import './index.css'

const basename = window.location.pathname.startsWith('/Cholas')
  ? '/Cholas'
  : '/'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocaleProvider>
      <BrowserRouter basename={basename}>
        <App />
      </BrowserRouter>
    </LocaleProvider>
  </StrictMode>,
)
