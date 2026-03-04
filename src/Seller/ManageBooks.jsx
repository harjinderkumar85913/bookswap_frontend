import React, { useEffect, useState } from 'react'

import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import apiServices from '../APISERVICES/apiServices';

export default function ManageBooks() {
    const [data, setData] = useState([])
    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")


    const fetchBookData = () => {
        let data = {
            sellerId: sessionStorage.getItem("sellerId")
        }
        apiServices.getallBooksData(data)
            .then((res) => {
                setData(res.data.data)
            })
            .catch((err) => {
                toast.error(err)
            })
    }

    useEffect(() => {
        fetchBookData();
    }, [])


    const handleStatus = (id, status) => {
        let data = {
            _id: id,
            status: status
        }
        apiServices.updateBookStatus(data)
            .then((res) => {
                toast.success(res.data.message);
                fetchBookData()
            })
            .catch((err) => {
                toast.error(err)
            })
    }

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
                                        <h1 className="page-title-text ">Manage Books</h1>
            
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
                                                    Manage Book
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
                            <div className="col-md-12 mx-auto" style={{ display: display, boxShadow: "0 4px 8px rgba(0, 0, 0, 0.9)" }}>
                                <div className='table-responsive'>
                                    <table class="table table-bordered  w-100 mx-auto">
                                        <thead>
                                            <tr>
                                                <th scope="col">Sr No</th>
                                                <th scope="col">Title</th>
                                                <th scope="col">Author</th>
                                                <th scope="col">Price</th>
                                                <th scope="col">Category</th>
                                                <th scope="col">Condition</th>
                                                <th scope="col">Description</th>
                                                <th scope="col">Image</th>

                                                <th scope="col">Status</th>
                                                <th scope="col" style={{ width: "100px" }}>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                data?.map((el, index) => (
                                                    <>
                                                        <tr>
                                                            <td>{index + 1}</td>
                                                            <td>{el.title}</td>
                                                            <td>{el.author}</td>
                                                            <td>₹ {el.price}</td>
                                                            <td>{el.categoryId?.categoryName}</td>
                                                            <td>{el.condition}</td>
                                                            <td>{el.description}</td>
                                                            <td><img src={el.image} height={100} alt="" /></td>
                                                            <td>{el.status}</td>

                                                            <td className='d-flex' style={{ textAlign: "center" }}>
                                                                {el.status === "Active" ? (
                                                                    <button
                                                                        title="Deactivate"
                                                                        onClick={() => handleStatus(el._id, "Inactive")}
                                                                        style={{
                                                                            height: "40px",
                                                                            width: "40px",
                                                                            marginRight: "6px",
                                                                            border: "1px solid #dc3545",
                                                                            backgroundColor: "#dc3545",
                                                                            color: "#fff",
                                                                            borderRadius: "4px",
                                                                            display: "inline-flex",
                                                                            alignItems: "center",
                                                                            justifyContent: "center",
                                                                            cursor: "pointer"
                                                                        }}
                                                                    >
                                                                        <i className="bi bi-ban"></i>
                                                                    </button>
                                                                ) : (
                                                                    <button
                                                                        title="Activate"
                                                                        onClick={() => handleStatus(el._id, "Active")}
                                                                        style={{
                                                                            height: "40px",
                                                                            width: "40px",
                                                                            marginRight: "6px",
                                                                            border: "1px solid #28a745",
                                                                            backgroundColor: "#28a745",
                                                                            color: "#fff",
                                                                            borderRadius: "4px",
                                                                            display: "inline-flex",
                                                                            alignItems: "center",
                                                                            justifyContent: "center",
                                                                            cursor: "pointer"
                                                                        }}
                                                                    >
                                                                        <i className="bi bi-check-circle"></i>
                                                                    </button>
                                                                )}

                                                                <Link to={`/seller/update-book/${el._id}`}>
                                                                    <button
                                                                        title="Edit"
                                                                        style={{
                                                                            height: "40px",
                                                                            width: "40px",
                                                                            border: "1px solid #343a40",
                                                                            backgroundColor: "#343a40",
                                                                            color: "#fff",
                                                                            borderRadius: "4px",
                                                                            display: "inline-flex",
                                                                            alignItems: "center",
                                                                            justifyContent: "center",
                                                                            cursor: "pointer"
                                                                        }}
                                                                    >
                                                                        <i className="bi bi-pencil-square"></i>
                                                                    </button>
                                                                </Link>
                                                            </td>
                                                        </tr>
                                                    </>
                                                ))
                                            }

                                        </tbody>
                                    </table>
                                </div>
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
