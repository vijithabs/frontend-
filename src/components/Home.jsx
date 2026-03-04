import axios from 'axios'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Home() {

    const [book, setBook] = useState([])

    useEffect(() => {

        const getBooks = async () => {
            try {

                const token = localStorage.getItem("token")
                

                if (!token) {
                    console.log("no token found");
                    return;

                }
                const res = await axios.get("http://localhost:3000/book/read",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )

                console.log(res.data)
                setBook(res.data.data)

            } catch (err) {
                console.log(err)
            }
        }

        getBooks()

    }, [])


    return (

        <>

            <Link to={'/create'}>
                <button style={{ margin: "30px" }}>Add Data</button>
            </Link>
            <br />
            {
                book?.map((object) => {
                    return (

                        <div style={{
                            border: '2px solid black ',
                            borderRadius: '8px',
                            // borderWidth: '30px',
                            padding: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',


                        }} key={object._id}>

                            <Link to={`/details/${object._id}`} >
                                <img
                                    src={object.imgURL.startsWith('http') ? object.imgURL : `http://localhost:3000/uploads/${object.imgURL}`}
                                    alt="" width={100}
                                />
                                <h3 style={{ color: 'red' }}>{object.author}</h3>

                            </Link>

                        </div >
                    )
                })

            }



        </>

    )
}

export default Home;