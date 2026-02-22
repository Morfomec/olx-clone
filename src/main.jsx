import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { Provider } from "react-redux"
import { store } from './store/store'
import ErrorBoundary from './components/ErrorBoundary.jsx'

import { AuthProvider } from "./context/AuthContext"

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <Provider store={store}>
      <AuthProvider>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
      </AuthProvider>
    </Provider>
  // </StrictMode>
)