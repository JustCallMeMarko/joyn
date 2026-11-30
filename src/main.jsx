import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import App from './App.jsx'
import { JoynApp } from './app/JoynApp.jsx'
import { useHashPath } from './router.js'

// "/" is the marketing landing page; "#/app/..." is the product.
function Root() {
  const path = useHashPath();
  return path.startsWith('/app') ? <JoynApp path={path} /> : <App />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
