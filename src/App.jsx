import { useState, useEffect } from 'react'
import Home from './components/Home'
import BookCreate from './components/BookCreate'
import BookDetails from './components/BookDetails'
import BookLogin from './components/BookLogin'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Header from './components/Header'

function App() {

  let [user, setUser] = useState(null)

  let navigate = useNavigate()

  useEffect(() => {
    let token = localStorage.getItem('token')

    if (!token) {
      navigate('/login')
    }
  }, [])

  const location = useLocation()

  return (
    <>

      {
        location.pathname !== "/login" &&
        <Header user={user} setUser={setUser} />
      }



      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<BookLogin user={user} setUser={setUser} />} />
        <Route path='/create' element={<BookCreate />} />
        <Route path="/details/:id" element={<BookDetails />} />

      </Routes>

    </>

  )
}
export default App
