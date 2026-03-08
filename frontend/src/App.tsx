import {HashRouter, Routes, Route} from 'react-router-dom'
import './App.css'
import Login from "./pages/Login.tsx"
import Register from "./pages/Register.tsx"
import PrivateRoute from "./routes/PrivateRoute.tsx";
import {HomePage} from "./pages/HomePage.tsx";
import {ProfilePage} from "./pages/ProfilePage.tsx";
import AppShellLayout from "./components/AppShellLayout.tsx";
function App() {
  return (
    <HashRouter>
        <Routes>
            <Route path='/login' element={<Login/>} />
            <Route path='/register' element={<Register/>} />

            <Route element={<PrivateRoute/>}>
                <Route element={<AppShellLayout/>}>
                <Route path='/' element={<HomePage/>} />
                <Route path='/profile/:username' element={<ProfilePage/>} />
            </Route>
            </Route>
        </Routes>
    </HashRouter>
  )
}

export default App
