import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { BookContext } from "../App";

function Header() {

const {user,setUser}=useContext(BookContext)


    let navigate = useNavigate()
    return (
        <>
            <nav >
                <h3>{user?.username}</h3> <br /><br />
                <p >{user?.email}</p>

                <button 
                className='bg-blue-800 text-white p-2 rounded absolute right-2 m-4 '
                onClick={() => {
                    localStorage.removeItem('token')
                    navigate('/login')
                }}>logout</button>
            </nav>
        </>
    )
}

export default Header;