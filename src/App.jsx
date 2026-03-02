import { useState, useEffect } from 'react'
import Home from './components/Home'
import BookCreate from './components/BookCreate'
import BookDetails from './components/BookDetails'
import BookLogin from './components/BookLogin'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'

function App() {

  let [user, setUser] = useState(null)

  return (
    <>
      <BrowserRouter>

        <Header user={user} setUser={setUser} />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<BookLogin user={user} setUser={setUser} />} />
          <Route path='/create' element={<BookCreate />} />
          <Route path="/details/:id" element={<BookDetails />} />

        </Routes>
      </BrowserRouter>
    </>

  )
}
export default App
