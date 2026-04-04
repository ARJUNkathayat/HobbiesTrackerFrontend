import { BrowserRouter,Route,Routes } from 'react-router-dom'
import './App.css'
import LoginPage from './pages/auth/LoginPage'
import { Profile } from './pages/profile/Profile'


function App() {
  

  return (
    <>
  <BrowserRouter>
  <Routes>
    <Route path='/signUp' element={<LoginPage/>}/>
    <Route path='/profile' element={<Profile/>}/>
  </Routes>
  </BrowserRouter>
    </>
  
  )
}

export default App
