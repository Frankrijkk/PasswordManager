import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@mantine/core/styles.css'
import App from './App.tsx'
import {AuthProvider} from "./store/AuthContext.tsx";
import {createTheme, MantineProvider} from "@mantine/core";
const theme=createTheme({
    primaryColor:'gray',
})
createRoot(document.getElementById('root')!).render(
    <MantineProvider theme={theme} defaultColorScheme={"dark"}>
        <StrictMode>
            <AuthProvider>
                <App  />
            </AuthProvider>
        </StrictMode>
    </MantineProvider>
            ,
)
