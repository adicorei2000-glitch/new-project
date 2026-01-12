
import React from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css"

import { BrowserRouter } from 'react-router-dom'
import RouterComp from './assets/router.jsx'

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error("Root element with id 'root' not found")
}

createRoot(rootElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <RouterComp />
    </BrowserRouter>
  </React.StrictMode>
)
