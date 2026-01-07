import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap styles
import App from './App.jsx'
import { EmiOptimisationProvider } from './context/EmiOptimisationContext.jsx';
import { BrowserRouter } from "react-router-dom";


createRoot(document.getElementById('root')).render(

  <StrictMode>
    <BrowserRouter>
      <EmiOptimisationProvider >
        <App />
      </EmiOptimisationProvider>
    </BrowserRouter>
  </StrictMode>
)
