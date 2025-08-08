import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import RoutedApp from './App.jsx'
import { AuthProvider } from "react-oidc-context";
import authService from './services/authService.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider {...authService.cognitoAuthConfig}>
      <RoutedApp />
    </AuthProvider>
  </StrictMode>,
)
