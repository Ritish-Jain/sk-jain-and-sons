import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App, { pageFor } from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App page={pageFor(window.location.pathname)} />
  </StrictMode>
)
// The HTML is pre-rendered at build time for SEO; hydrate it when present.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
