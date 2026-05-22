import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AppProvider } from './context/Appcontext.tsx';

import { GoogleOAuthProvider } from '@react-oauth/google';


// export const server = "http://localhost:5000
export const server = "https://server-qh40.onrender.com";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider>
      <GoogleOAuthProvider clientId='524186728960-qakg9rqsca7mep2sdceq6g8jrfm6ct7m.apps.googleusercontent.com'>
        <App />
      </GoogleOAuthProvider>
    </AppProvider>
  </StrictMode>,
)
