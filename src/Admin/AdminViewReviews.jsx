import React, { useEffect, useState } from 'react'

import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import apiServices from '../APISERVICES/apiServices';

export default function AdminViewReviews() {
    const [data, setData] = useState([])
    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")


    const fetchBookData = () => {
       
        apiServices.getAllReviewData()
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

    console.log(data)
    const handleStatus = (id, status) => {
        let data = {
            _id: id,
            status: status
        }
        apiServices.updateExchangeData(data)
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
                            <h1 className="page-title-text ">View Reviews</h1>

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
                                       View Reviews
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

                                <div className="table-responsive">
                                    <table className="table table-bordered w-100">
                                        <thead>
                                            <tr>
                                                <th>Sr No</th>
                                                <th>Purchaser Info</th>
                                                <th>Seller Info</th>
                                                <th>Book Info</th>
                                                <th>Rating</th>
                                                <th>Review Message</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {data?.map((el, index) => (
                                                <tr key={el._id}>
                                                    <td>{index + 1}</td>

                                                    <td>
                                                        <ul className="mb-0">
                                                            <li>👤 {el.purchaserId?.name}</li>
                                                            <li>📧 {el.purchaserId?.email}</li>
                                                            <li>📞 {el.purchaserId?.contact}</li>
                                                        </ul>
                                                    </td>
                                                     <td>
                                                        <ul className="mb-0">
                                                            <li>👤 {el.sellerId?.name}</li>
                                                            <li>📧 {el.sellerId?.email}</li>
                                                            <li>📞 {el.sellerId?.contact}</li>
                                                        </ul>
                                                    </td>
                                                    <td>
                                                        <ul className="mb-0">
                                                            <li>📚 {el.bookId?.title}</li>
                                                            <li>✍️ {el.bookId?.author}</li>
                                                        </ul>
                                                    </td>

                                                    <td>
                                                        {Array.from({ length: el.rating }, (_, i) => (
                                                            <span key={i}>⭐</span>
                                                        ))}
                                                    </td>

                                                    <td>{el.reviewMessage}</td>
                                                </tr>
                                            ))}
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
