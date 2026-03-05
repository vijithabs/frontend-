import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from "react-router-dom";
import Loading from './Loading';

function BookDetails() {
    const [book, setBook] = useState(null)
    const [error, setError] = useState("")

    let { id } = useParams()



    useEffect(() => {


        async function getData() {
            const token = localStorage.getItem("token")
            try {

                const res = await axios.get(`http://localhost:3000/book/details/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }

                })
                console.log(res.data.data);

                setBook(res.data.data)
            } catch (error) {
                console.log(error)
                setError("Failed to load book details")
            }
        }

        getData()


    }, [])


    if (!book) {
        return (
            <Loading />
        );
    }


    return (
        <>
            <div className="flex justify-center items-center min-h-screen bg-gray-300">
                <div className="bg-white shadow-lg rounded-xl p-6 w-80 flex flex-col items-center gap-4">
                    <img
                        className="w-40 h-52 object-cover rounded-lg"
                        src={book?.imgURL.startsWith('http') ? book.imgURL : `http://localhost:3000/uploads/${book.imgURL}`}
                        alt="" width={100}
                    />

                    <h1 className='text-xl font-bold  text-blue-800'>{book?.title}</h1>
                    <h2 className="text-md text-blue-600">{book?.author}</h2>
                    <h3 className="text-sm text-blue-500 text-center">{book?.description}</h3>
                </div>
            </div>

        </>
    )

}



















export default BookDetails;