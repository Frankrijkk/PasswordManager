import {HashRouter, Routes, Route, Navigate} from 'react-router-dom'
import './App.css'
import Login from "./pages/Login.tsx"
import Register from "./pages/Register.tsx"
import PrivateRoute from "./routes/PrivateRoute.tsx";
import PasswordDashboard from "./pages/HomePage.tsx";
import {ProfilePage} from "./pages/ProfilePage.tsx";
import AppShellLayout from "./components/AppShellLayout.tsx";
import AboutMe from "./pages/About-Me.tsx";
function PasswordRedirect(){
    const username = localStorage.getItem('username')
    if (username){
        return <Navigate to={`/passwords/${username}`} replace />
    }
    return <Navigate to="/login" replace />
}
function App() {

  return (
    <HashRouter>
        <Routes>
            <Route path='/login' element={<Login/>} />
            <Route path='/register' element={<Register/>} />
            <Route path={'/about-me'} element={<AboutMe/>}/>
            <Route element={<PrivateRoute/>}>
                <Route element={<AppShellLayout/>}>
                    <Route index element={<PasswordRedirect/>}/>
                <Route path='/passwords/:username' element={<PasswordDashboard/>} />
                <Route path='/profile/:username' element={<ProfilePage/>} />
            </Route>
            </Route>
        </Routes>
    </HashRouter>
  )
}

export default App
