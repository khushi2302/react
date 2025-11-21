import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { UsersProvider } from './context/UsersProvider'


createRoot(document.getElementById('root')!).render(
<React.StrictMode>
<UsersProvider>
<App />
</UsersProvider>
</React.StrictMode>
)