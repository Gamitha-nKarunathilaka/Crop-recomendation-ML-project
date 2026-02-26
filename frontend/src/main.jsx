import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/*Browser router eken application ek wrap krgnn oni*/}
    <BrowserRouter>
        <App/>
    </BrowserRouter>
  </StrictMode>
);
