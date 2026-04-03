import { BrowserRouter,Route,Routes } from 'react-router-dom'
import './App.css'
import LoginPage from './pages/auth/LoginPage'


function App() {
  

  return (
    <>
  <BrowserRouter>
  <Routes>
    <Route path='/signUp' element={<LoginPage/>}/>
  </Routes>
  </BrowserRouter>
    </>
  
  )
}

export default App
