import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from "react-router-dom";

function BookDetails() {
    const [book, setBook] = useState(null)
    const [error, setError] = useState("")

    let { id } = useParams()
   


    useEffect(() => {


        async function getData() {
            try {
                const res = await axios.get(`http://localhost:3000/book/details/${id}`)
                console.log(res.data.data);

                setBook(res.data.data)
            } catch (error) {
                console.log(error)
                setError("Failed to load book details")
            }
        }

        getData()


    }, [id])


    if (!book) {
        <h2>LOADING...</h2>
        return;
    }


    return (
        <>
            <img
                src={book?.imgURL.startsWith('http') ? book.imgURL : `http://localhost:3000/uploads/${book.imgURL}`}
                alt="" width={100}
            />

            <h1>{book?.title}</h1>
            <h2>{book?.author}</h2>
            <h3>{book?.description}</h3>

        </>
    )

}



















export default BookDetails;