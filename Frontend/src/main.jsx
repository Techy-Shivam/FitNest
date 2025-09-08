import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import ContextApi from './context/ContextApi.jsx'
import UserContext from './context/UserContext.jsx'
import StoreContextProvider from './context/StoreContext.jsx'

createRoot(document.getElementById('root')).render(
  <>
  <BrowserRouter>
  <ContextApi>
    <UserContext>
      <StoreContextProvider>
    <App />
      </StoreContextProvider>
    </UserContext>
  </ContextApi>
  </BrowserRouter>
  </>,
)
