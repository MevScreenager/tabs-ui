'use client'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app.js'
import { TabsProvider } from '../../../tabs/src/index.js'
import './main.css'
import '@gravity-ui/uikit/styles/fonts.css';
import '@gravity-ui/uikit/styles/styles.css';
import './themizator.css';
import { ThemeProvider } from '@gravity-ui/uikit'
import { MenuProvider } from '@/entities/tab/index.js'

const titleElement = document.getElementById("app-title")
if (titleElement) titleElement.textContent = import.meta.env.VITE_APP_TITLE

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme='system'>
        <TabsProvider>
            <MenuProvider>
                <App />
            </MenuProvider>
        </TabsProvider>
    </ThemeProvider>
  </StrictMode>,
)
