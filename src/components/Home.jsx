import axios from 'axios'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SkeletonLoader from './SkeletonLoader'

function Home() {

    const [book, setBook] = useState(null)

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

    if (!book) {


        return (
            <div className='flex flex-wrap gap-3 justify-center'>
                {
                    Array(6).fill().map((_, index) => (
                        <SkeletonLoader />
                    ))
                }
            </div>

        );
    }


    return (

        <>

            <Link to={'/create'}>
                <button className='bg-red-500 fixed bottom-5 right-5 text-white p-2 rounded hover:bg-red-600 transition m-4'>Add Data</button>
            </Link>
            <br />
            <div className='flex gap-3 flex-wrap justify-center'>
                {
                    book?.map((object) => {
                        return (


                            <div className='"bg-white shadow-lg rounded-xl p-6 w-80 flex flex-col items-center gap-4 hover:bg-gray-200 ' key={object._id}>

                                <Link to={`/details/${object._id}`} >
                                    <img

                                        src={object.imgURL.startsWith('http') ? object.imgURL : `http://localhost:3000/uploads/${object.imgURL}`}
                                        alt="" width={100}
                                    />
                                    <h3>{object.author}</h3>

                                </Link>

                            </div >
                        )
                    })

                }
            </div>



        </>

    )
}

export default Home;