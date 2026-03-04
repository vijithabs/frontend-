import { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom";
import axios from "axios";


function BookLogin(props) {

    console.log(props);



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
            props.setUser(res.data.data)
            navigate("/")
        } catch (err) {
            console.log(err);
            setError(err.message)

        }



    }



    return (
        <>

            <div style={{ padding: "50px" }}>
                <h2 style={{
                    color: "green",
                    fontSize: '30px'
                }}>Login Page</h2>
                <input type="text" placeholder="Email" onChange={(event) => setEmail(event.target.value)} /> <br /> <br />
                <input type="text" placeholder="Password" onChange={(event) => setPassword(event.target.value)} /><br /> <br />


                <p style={{ color: "red" }}>{error}</p>

                <button onClick={handleLogin}>Login</button>



            </div>
        </>
    )
}
export default BookLogin