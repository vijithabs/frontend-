import { useState, useEffect, createContext } from 'react'
import Home from './components/Home'
import BookCreate from './components/BookCreate'
import BookDetails from './components/BookDetails'
import BookLogin from './components/BookLogin'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Header from './components/Header'

export let BookContext = createContext()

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
      <BookContext.Provider value={{ user, setUser }}>
        {
          location.pathname !== "/login" &&
          <Header />
        }



        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<BookLogin />} />
          <Route path='/create' element={<BookCreate />} />
          <Route path="/details/:id" element={<BookDetails />} />

        </Routes>

      </BookContext.Provider >

    </>

  )
}
export default App
