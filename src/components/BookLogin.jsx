import { useState, useEffect, useContext } from 'react'
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { BookContext } from '../App';


function BookLogin() {

    const { user, setUser } = useContext(BookContext)



    const [email, setEmail] = useState(null)
    const [password, setPassword] = useState(null)
    const [error, setError] = useState("")
    const navigate = useNavigate();




    async function handleLogin() {


        if (!email || !password) {
            setError("All fields are required")
            return
        }
        try {
            const res = await axios.post('http://localhost:3000/login',
                { email, password })
            console.log('====>', res);
            localStorage.setItem('token', res.data.token)
            setUser(res.data.data)
            navigate("/")
        } catch (err) {
            console.log(err);
            setError(err.message)

        }



    }



    return (
        <>
            <div className="flex justify-center items-center h-screen bg-linear-to-r from-blue-500 to-purple-600">
                <div className='flex flex-col p-10 w-75 border  bg-white/40 rounded-2xl shadow-1g  gap-3'>
                    <h2 className='text-center text-2xl font-bold m-4 '>Login Page</h2>

                    <input type="text" placeholder="Email" className='border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400' onChange={(event) => setEmail(event.target.value)} /> <br /> <br />
                    <input type="text" placeholder="Password" className='border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400' onChange={(event) => setPassword(event.target.value)} /> <br /> <br />


                    <p className='text-red-500'>{error}</p>

                    <button
                        className='bg-blue-800 text-white p-2 rounded hover:bg-blue-600 transition'
                        onClick={handleLogin}>Login</button>





                </div >
            </div >
        </>
    )
}
export default BookLogin