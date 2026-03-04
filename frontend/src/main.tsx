import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {AuthProvider} from "./store/AuthContext.tsx";
import {MantineProvider} from "@mantine/core";

createRoot(document.getElementById('root')!).render(
    <MantineProvider>
        <StrictMode>
            <AuthProvider>
                <App />
            </AuthProvider>
        </StrictMode>
    </MantineProvider>
            ,
)
