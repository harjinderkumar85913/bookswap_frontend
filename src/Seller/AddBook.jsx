import React, { useEffect, useState } from 'react'

import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import apiServices from '../APISERVICES/apiServices';

export default function AddBook() {

    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("")
    const [condition, setCondition] = useState("")
    const [price, setPrice] = useState("")
    const [categoryId, setCategoryId] = useState("")
    const [description, setDescription] = useState("")
    const [image, setImage] = useState("")
    const [categoryData, setCategoryData] = useState([])
    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")
    const nav = useNavigate()

    useEffect(() => {
        apiServices.getallCategoryData()
            .then((res) => {
                setCategoryData(res.data.data)
            })
            .catch((err) => {
                toast.error(err)
            })
    }, [])

    const filteredCategory = categoryData.filter((el) => {
        return el.status == "Active"
    })
    const addData = (e) => {
        e.preventDefault();
        const token = sessionStorage.getItem("token")
        setLoad(true)
        setDisplay("none")
        let data = new FormData();
        data.append("title", title)
        data.append("author", author)
        data.append("condition", condition)
        data.append("price", price)
        data.append("image", image)
        data.append("description", description)
        data.append("sellerId", sessionStorage.getItem("sellerId"))
        data.append("categoryId", categoryId)
        apiServices.addBook(data, { headers: token })
            .then((res) => {
                if (res.data.success) {
                    toast.success(res.data.message);
                    nav("/seller/manage-book")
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
                            <h1 className="page-title-text ">Add Book</h1>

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
                                            to={"/seller"}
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
                                        Add Book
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
                                <div className="heading_container ">
                                    <h2 className="">Add Book</h2>
                                </div>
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
                                            <label>Condition</label>
                                            <input type="text" required value={condition} onChange={(e) => setCondition(e.target.value)} placeholder="Condition" />
                                        </div>
                                        <div>
                                            <label>Price</label>
                                            <input type="number"   min="1" step="1" required value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" />
                                        </div>
                                        <div>
                                            <label>Select Category</label>
                                            <select name="" className='form-control' required id="" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                                                <option value="">Select Category</option>
                                                {
                                                    filteredCategory?.map((el) => (
                                                        <>
                                                            <option value={el._id}>{el.categoryName}</option>
                                                        </>
                                                    ))
                                                }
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
                                                val ue={description} required onChange={(e) => setDescription(e.target.value)}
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
