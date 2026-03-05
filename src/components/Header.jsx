import { useNavigate } from "react-router-dom";

function Header(props) {




    let navigate = useNavigate()
    return (
        <>
            <nav >
                <h3>{props?.user?.username}</h3> <br /><br />
                <p >{props?.user?.email}</p>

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