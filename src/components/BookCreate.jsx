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

            const res = await axios.post('http://localhost:3000/book', formData)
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
            <div style={{ padding: "50px" }}>

                <input type="text" placeholder="Author" onChange={(event) => setAuthor(event.target.value)} /> <br /> <br />
                <input type="text" placeholder="Title" onChange={(event) => setTitle(event.target.value)} /><br /> <br />
                <input type="text" placeholder="Description" onChange={(event) => setDescription(event.target.value)} /><br /> <br />
                <input type="file" accept='image/*' onChange={(event) => setFile(event.target.files[0])} /><br /> <br />

                <p style={{ color: "red" }}>{error}</p>

                <button onClick={handleSubmit}>Send Data</button>



            </div>
        </>
    )
}

export default BookCreate