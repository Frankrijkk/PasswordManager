import {HashRouter, Routes, Route} from 'react-router-dom'
import './App.css'
import Login from "./pages/Login.tsx"
import Register from "./pages/Register.tsx"
import PrivateRoute from "./routes/PrivateRoute.tsx";
function App() {

  return (
    <HashRouter>
        <Routes>
            <Route path='/login' element={<Login/>} />
            <Route path='/register' element={<Register/>} />

            <Route element={<PrivateRoute/>}>
                <Route path='/' element={<h1>Home</h1>} />
                <Route path='/:user' element={<h1>Profile</h1>} />
            </Route>
        </Routes>
    </HashRouter>
  )
}

export default App
