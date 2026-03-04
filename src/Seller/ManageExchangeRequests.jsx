import React, { useEffect, useState } from 'react'

import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import apiServices from '../APISERVICES/apiServices';
import { WiLightning } from 'react-icons/wi';

export default function ManageExchangeRequests() {
    const [data, setData] = useState([])
    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")
    const [orderStatus, setOrderStatus] = useState("Request Placed")


    const fetchBookData = () => {
        let data = {
            sellerId: sessionStorage.getItem("sellerId")
        }
        apiServices.getallExchangeRequest(data)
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
    const handleOrderStatus = (order) => {
        setOrderStatus(order)
        fetchCartData()
    }

    const filteredOrderData = data.filter((el) => {
        return el.orderStatus == orderStatus
    })
    const handleStatus = (id, status) => {
        let data = {
            _id: id,
            orderStatus: status,

        }

        apiServices.updateExchangeRequestStatus(data)
            .then((res) => {
                toast.success(res.data.message)
                fetchBookData()
                setOrderStatus(status)
            })
            .catch((err) => {
                toast.error(err.message)
            })
    }

    const handleStatus1 = (id, status) => {
        let data = {
            _id: id,
            status: status,

        }

        apiServices.updateExchangeRequestStatus(data)
            .then((res) => {
                toast.success(res.data.message)
                fetchBookData()

            })
            .catch((err) => {
                toast.error(err.message)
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
                            <h1 className="page-title-text ">Manage Exchange Requests</h1>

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
                                        Manage Exchange Requests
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
                            <div className="col-7 ms-auto mb-4">
                                <button
                                    className='ms-lg-5'
                                    style={{
                                        height: "40px",
                                        width: "200px",
                                        marginRight: "6px",
                                        border: "1px solid #b6616a",
                                        backgroundColor: "#9b565d",
                                        color: "#fff",
                                        borderRadius: "4px",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer"
                                    }}
                                    onClick={() => handleOrderStatus("Request Placed")}
                                >
                                    Requests
                                </button>



                                <button
                                    style={{
                                        height: "40px",
                                        width: "100px",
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
                                    onClick={() => handleOrderStatus("Processing")}
                                >
                                    Processing
                                </button>

                                <button
                                    style={{
                                        height: "40px",
                                        width: "100px",
                                        marginRight: "6px",
                                        border: "1px solid #3a389e",
                                        backgroundColor: "#492e94",
                                        color: "#fff",
                                        borderRadius: "4px",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer"
                                    }}
                                    onClick={() => handleOrderStatus("Shipped")}
                                >
                                    Shipped
                                </button>

                                <button
                                    style={{
                                        height: "40px",
                                        width: "100px",
                                        marginRight: "6px",
                                        border: "1px solid #35b365",
                                        backgroundColor: "#2ab140",
                                        color: "#fff",
                                        borderRadius: "4px",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer"
                                    }}
                                    onClick={() => handleOrderStatus("Delivered")}
                                >
                                    Delivered
                                </button>
                            </div>
                            {load ? <Loader /> : null}

                            <div className="col-md-12 mx-auto table-responsive" style={{ display: display, boxShadow: "0 4px 8px rgba(0, 0, 0, 0.9)" }}>

                                <table class="table table-bordered  w-100 mx-auto">
                                    <thead>
                                        <tr>
                                            <th scope="col">Sr No</th>
                                            <th scope="col">Title</th>
                                            <th scope="col">Author</th>
                                            <th scope="col">Condition</th>
                                            <th scope="col">Description</th>
                                            <th scope="col">Offered Price</th>
                                            <th scope="col">Image</th>

                                            <th scope="col">Status</th>
                                            <th scope="col">Payment Status</th>
                                            <th scope="col">Order Status</th>
                                            <th scope="col">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            filteredOrderData.length === 0 ? (
                                                <tr>
                                                    <td colSpan="11" className="text-center py-4">
                                                        <h5 className="text-muted">No data available 📭</h5>
                                                    </td>
                                                </tr>) : (
                                                filteredOrderData?.map((el, index) => (
                                                    <>
                                                        <tr>
                                                            <td>{index + 1}</td>
                                                            <td>{el.title}</td>
                                                            <td>{el.author}</td>

                                                            <td>{el.condition}</td>
                                                            <td>{el.description}</td>
                                                            <td>
                                                                {typeof el.offeredPrice === "string" &&
                                                                    el.offeredPrice.trim() !== "" ? (
                                                                    <>
                                                                        ₹ {el.offeredPrice}
                                                                    </>

                                                                ) : (
                                                                    <p className="text-danger">Offered Price not available yet</p>
                                                                )}
                                                            </td>

                                                            <td><img src={el.image} height={100} alt="" /></td>
                                                            <td>{el.status}</td>
                                                            <td>{el.paymentStatus}</td>
                                                            <td>{el.orderStatus}</td>
                                                            <td>
                                                                {
                                                                    el.status == "Pending" ? (
                                                                        <>
                                                                            <div className='d-flex'>
                                                                                <button
                                                                                    style={{
                                                                                        height: "40px",
                                                                                        width: "100px",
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
                                                                                    onClick={() => handleStatus1(el._id, "Reject")}
                                                                                >
                                                                                    Reject
                                                                                </button>
                                                                                <button
                                                                                    style={{
                                                                                        height: "40px",
                                                                                        width: "100px",
                                                                                        marginRight: "6px",
                                                                                        border: "1px solid #158f1b",
                                                                                        backgroundColor: "#32af19",
                                                                                        color: "#fff",
                                                                                        borderRadius: "4px",
                                                                                        display: "inline-flex",
                                                                                        alignItems: "center",
                                                                                        justifyContent: "center",
                                                                                        cursor: "pointer"
                                                                                    }}
                                                                                    onClick={() => handleStatus1(el._id, "Accept")}
                                                                                >
                                                                                    Accept
                                                                                </button>
                                                                            </div>

                                                                        </>
                                                                    ) : el.status === "Accept" && el.orderStatus === "Request Placed" ? (
                                                                        <>
                                                                            <div className='d-flex'>
                                                                                <Link to={"/seller/add-offered-price/" + el._id}> <button

                                                                                style={{
                                                                                    height: "40px",
                                                                                    width: "180px",
                                                                                    marginRight: "6px",
                                                                                    border: "1px solid #554445",
                                                                                    backgroundColor: "#685658",
                                                                                    color: "#fff",
                                                                                    borderRadius: "4px",
                                                                                    display: "inline-flex",
                                                                                    alignItems: "center",
                                                                                    justifyContent: "center",
                                                                                    cursor: "pointer",

                                                                                }}
                                                                                disabled={!!el.offeredPrice}
                                                                            >
                                                                                Add Price
                                                                            </button></Link>
                                                                            <button
                                                                                onClick={() => handleStatus(el._id, "Processing")}
                                                                                style={{
                                                                                    height: "40px",
                                                                                    width: "100px",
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
                                                                                Processing
                                                                            </button>
                                                                            </div>
                                                                        </>
                                                                    ) : el.status === "Accept" && el.orderStatus === "Processing" ? (
                                                                        <>
                                                                            <button
                                                                                onClick={() => handleStatus(el._id, "Shipped")}
                                                                                style={{
                                                                                    height: "40px",
                                                                                    width: "100px",
                                                                                    marginRight: "6px",
                                                                                    border: "1px solid #554445",
                                                                                    backgroundColor: "#685658",
                                                                                    color: "#fff",
                                                                                    borderRadius: "4px",
                                                                                    display: "inline-flex",
                                                                                    alignItems: "center",
                                                                                    justifyContent: "center",
                                                                                    cursor: "pointer"
                                                                                }}
                                                                            >
                                                                                Shipped
                                                                            </button>
                                                                        </>
                                                                    ) : el.status === "Accept" && el.orderStatus === "Shipped" ? (
                                                                        <>
                                                                            <button
                                                                                onClick={() => handleStatus(el._id, "Delivered")}
                                                                                style={{
                                                                                    height: "40px",
                                                                                    width: "100px",
                                                                                    marginRight: "6px",
                                                                                    border: "1px solid #35b365",
                                                                                    backgroundColor: "#2ab140",
                                                                                    color: "#fff",
                                                                                    borderRadius: "4px",
                                                                                    display: "inline-flex",
                                                                                    alignItems: "center",
                                                                                    justifyContent: "center",
                                                                                    cursor: "pointer"
                                                                                }}
                                                                            >
                                                                                Delivered
                                                                            </button>
                                                                        </>
                                                                    ) : (
                                                                        <>
                                                                            <p className="text-danger">No Action Taken</p>
                                                                        </>
                                                                    )
                                                                }
                                                            </td>




                                                        </tr>
                                                    </>
                                                ))
                                            )
                                        }

                                    </tbody>
                                </table>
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
