import React, { useEffect, useState } from 'react'

import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { Link, useNavigate, useParams } from 'react-router-dom';
import apiServices from '../APISERVICES/apiServices';

export default function AddExchangeRequest() {

    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("")
    const [condition, setCondition] = useState("")
   
    const [description, setDescription] = useState("")
    const [image, setImage] = useState("")
    const [sellerId, setSellerId] = useState("")
    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")
    const nav = useNavigate()
    const params = useParams()
    const id = params.id



    useEffect(() => {
        let data = {
            _id:id
        }
        apiServices.getsingleBook(data)
            .then((res) => {
                setSellerId(res.data.data.sellerId)
            })
            .catch((err) => {
                toast.error(err)
            })
    }, [])

  
    const addData = (e) => {
        e.preventDefault();
        const token = sessionStorage.getItem("token")
        setLoad(true)
        setDisplay("none")
        let data = new FormData();
        data.append("title", title)
        data.append("author", author)
        data.append("condition", condition)
         data.append("newBookId", id)
        data.append("image", image)
        data.append("description", description)
        data.append("purchaserId", sessionStorage.getItem("purchaserId"))
         data.append("sellerId",sellerId )

        apiServices.addExchangeRequest(data, { headers: token })
            .then((res) => {
                if (res.data.success) {
                    toast.success(res.data.message);
                    nav("/view-exchange")
                } else {
                    toast.error(res.data.message);
                    console.log(res.data.error);
                    console.log(res.data.errors);
                }
            })
            .catch((err) => {
                console.log(err);
            })
            .finally(() => {
                setLoad(false);
                setDisplay("block");
            });
    };

    return (
        <>
            <>
                <div
                    className="page-header book-hero "
                    style={{
                        backgroundImage: "url('/images/book.jpg')",
                        backgroundSize: "cover", backgroundRepeat: "no-repeat", height: "400px"
                    }}
                >
                    <div className='h-100 w-100 pt-4' style={{ backgroundColor: "rgba(0,0,0,0.7)" }}>
                        <div className="container position-relative text-center text-white mt-5">
                            <h1 className="page-title-text ">Add Exchange Request</h1>

                            <nav
                                style={{
                                    marginTop: "15px",
                                    display: "flex",
                                    justifyContent: "center",
                                }}
                            >
                                <ul
                                    style={{
                                        listStyle: "none",
                                        display: "flex",
                                        gap: "10px",
                                        padding: 0,
                                        margin: 0,
                                        fontSize: "16px",
                                        color: "#fff",
                                        fontWeight: 500,
                                        alignItems: "center",
                                    }}
                                >
                                    <li>
                                        <Link
                                            to={"/"}
                                            style={{
                                                textDecoration: "none",
                                                color: "white",
                                                transition: "0.3s",
                                            }}
                                            onMouseOver={(e) => (e.target.style.color = "#ffce54")}
                                            onMouseOut={(e) => (e.target.style.color = "white")}
                                        >
                                            Home
                                        </Link>
                                    </li>

                                    <li style={{ color: "#ddd", fontWeight: "bold" }}>›</li>

                                    <li
                                        style={{
                                            color: "#ffce54",
                                            fontWeight: 600,
                                        }}
                                    >
                                        Add Exchange Request
                                    </li>
                                </ul>
                            </nav>

                        </div>
                    </div>

                </div>
                {/* contact section */}
                <section className="contact_section layout_padding">
                    <div className="container">
                        <div className="row">
                            {load ? <Loader /> : null}

                            <div className="col-md-6 mx-auto" style={{ display: display }}>

                                <form onSubmit={addData}>
                                    <div className='p-3  rounded-5' style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.9)" }}>

                                        <div>
                                            <label>Title</label>
                                            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
                                        </div>
                                        <div>
                                            <label>Author</label>
                                            <input type="text" required value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author" />
                                        </div>
                                       
                                        
                                        <div>
                                            <label>Select Condition</label>
                                            <select name="" required className='form-control' id="" value={condition} onChange={(e) => setCondition(e.target.value)}>
                                                <option value="">Select Condition</option>
                                               <option value="new">New</option>
                                               <option value="very good">Very Good</option>
                                               <option value="fair">Fair</option>
                                               <option value="poor">Poor</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label>Image</label>
                                            <input type="file" required onChange={(e) => setImage(e.target.files[0])} placeholder="Category Image" />
                                        </div>
                                        <div>
                                            <label>Description</label>
                                            <input
                                                type="text"
                                                className="message-box"
                                                placeholder="Description"
                                                required
                                                value={description} onChange={(e) => setDescription(e.target.value)}
                                            />
                                        </div>




                                        <div className="btn-box">
                                            <button type='submit'>SAVE</button>
                                        </div>
                                    </div>
                                </form>
                            </div>

                        </div>
                    </div>
                </section>
                {/* end contact section */}
                {/* info section */}

                {/* end info section */}
            </>


        </>
    )
}
