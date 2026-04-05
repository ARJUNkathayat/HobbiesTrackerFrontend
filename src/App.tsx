import { BrowserRouter,Route,Routes } from 'react-router-dom'
import './App.css'
import LoginPage from './pages/auth/LoginPage'
import { Profile } from './pages/profile/Profile'
import Dashboard from './pages/dashboard/Dashboard'


function App() {
  

  return (
    <>
  <BrowserRouter>
  <Routes>
    <Route path='/signUp' element={<LoginPage/>}/>
    <Route path='/profile' element={<Profile/>}/>
    <Route path='/dashboard' element = {<Dashboard/>}/>
  </Routes>
  </BrowserRouter>
    </>
  
  )
}

export default App
