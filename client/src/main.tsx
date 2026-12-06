import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import './hooks/usePwaInstall'
import './utils/chunkReload'
import './utils/escapeToClose'

import { auth } from './firebase'
import { signInFromTardinHub } from './tardinHubSso'

void signInFromTardinHub(auth, 'formcraft').catch(() => {})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
