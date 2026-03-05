import { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom";
import axios from "axios"

function BookCreate() {
    const [author, setAuthor] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [file, setFile] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate();


    async function handleSubmit() {

        if (!author || !title || !description || !file) {
            setError("All fields are required")
            return
        }

        try {
            const formData = new FormData()
            formData.append("author", author)
            formData.append("title", title)
            formData.append("description", description)
            formData.append("image", file)

            const res = await axios.post('http://localhost:3000/book', formData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            console.log(res.data);
            navigate("/")

        }
        catch (err) {
            console.log(err);
            setError(err.message)

        }



        // fetch('http://localhost:3000/book', {
        //     method: "POST",
        //     headers: {
        //         "Content-Type": "application/json"
        //     },
        //     body: JSON.stringify({
        //         author,
        //         title,
        //         description,
        //         imgURL
        //     })
        // }
        // ).then(async (res) => {
        //     console.log(res);

        //     if (res.status == 200) {
        //         return res.json()
        //     } else {

        //         let err = await res.json()
        //         throw new Error(err.message)
        //     }


        // }).then((data) => {
        //     console.log(data);
        //     navigate("/")
        // })
        // .catch((error) => {
        //     console.log(error);

        // })
        // })


    }

    return (
        <>

            <div className="flex justify-center items-center h-screen  bg-gray-200">
                <div className='flex flex-col p-8 w-75 border  rounded-2xl shadow-1g bg-linear-to-r from-purple-100 to-pink-200'>

                    <input type="text" placeholder="Author" className='border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400' onChange={(event) => setAuthor(event.target.value)} /> <br /> <br />
                    <input type="text" placeholder="Title" className='border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400' onChange={(event) => setTitle(event.target.value)} /><br /> <br />
                    <input type="text" placeholder="Description" className='border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400' onChange={(event) => setDescription(event.target.value)} /><br /> <br />
                    <input type="file" accept='image/*' className='border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400' onChange={(event) => setFile(event.target.files[0])} /><br /> <br />

                    <p style={{ color: "red" }}>{error}</p>

                    <button
                        className='bg-purple-600 text-white p-2 rounded hover:bg-purple-500 transition'
                        onClick={handleSubmit}>Send Data</button>



                </div>
            </div >
        </>
    )
}

export default BookCreate