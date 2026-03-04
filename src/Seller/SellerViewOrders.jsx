import React, { useEffect, useState } from 'react'
import apiServices from '../APISERVICES/apiServices';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function SellerViewOrders() {
    const [cartData, setcartData] = useState([]);
    const[orderStatus,setOrderStatus] = useState("Order Placed")

    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")
    const nav = useNavigate()

    const fetchCartData = () => {
        let data = {
            sellerId: sessionStorage.getItem("sellerId")
        }
        apiServices.getallCartData(data)
            .then((res) => {
                setcartData(res.data.data)
            })
            .catch((err) => {
                console.log(err)
            })
    }
    useEffect(() => {
        fetchCartData()
    }, [])

    const handleOrderStatus = (order) =>{
        setOrderStatus(order)
        fetchCartData()
    }
     const filteredCartData = cartData.filter((el) => {
        return el.orderStatus == orderStatus && el.paymentStatus == "Paid"
    })

    const totalPrice = filteredCartData.reduce((sum, item) => {
        return sum + Number(item?.bookId?.price || 0);
    }, 0);
 
    const handleStatus = (id, status) => {
        let data = {
            _id: id,
            orderStatus: status
        }

        apiServices.updateCartStatus(data)
            .then((res) => {
                toast.success(res.data.message)
                fetchCartData()
                setOrderStatus(status)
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
                            <h1 className="page-title-text ">View Orders</h1>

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
                                        View Orders
                                    </li>
                                </ul>
                            </nav>

                        </div>
                    </div>

                </div>
                {/* catagory section */}
                <section className="catagory_section layout_padding">
                    <div className="catagory_container">
                        <div className="container ">

                            <div className="row">
                                <div className="col-6 ms-auto mb-4">
                                    <button
                                        className='ms-lg-5'
                                        style={{
                                            height: "40px",
                                            width: "150px",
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
                                        onClick={() =>handleOrderStatus("Order Placed")}
                                    >
                                        Placed Orders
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
                                        onClick={() =>handleOrderStatus("Processing")}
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
                                        onClick={() =>handleOrderStatus("Shipped")}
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
                                        onClick={() =>handleOrderStatus("Delivered")}
                                    >
                                       Delivered
                                    </button>
                                </div>
                                <div className='table-responsive'>
                                    <table class="table table-bordered">
                                    <thead>
                                        <tr>
                                            <th scope="col">Sr No</th>
                                            <th scope="col">Title</th>
                                             <th scope="col">Author</th>
                                            <th scope="col">image</th>
                                            <th scope="col">Price</th>
                                            <th scope="col">Seller Name</th>
                                            <th scope="col">Payment Status</th>
                                            <th scope="col">Order Status</th>
                                            <th scope="col">Action</th>
                                        </tr>
                                    </thead>
                                    {
                                         filteredCartData.length === 0 ? (
                                                <tr>
                                                    <td colSpan="11" className="text-center py-4">
                                                        <h5 className="text-muted">No data available 📭</h5>
                                                    </td>
                                                </tr>):
                                        (filteredCartData?.map((el, ind) => (
                                            <>


                                                <tbody>
                                                    <tr>
                                                        <th scope="row">{ind + 1}</th>
                                                        <td>{el?.bookId?.title}</td>
                                                        <td>{el?.bookId?.author}</td>
                                                        <td><img src={el?.bookId?.image} height={80} alt="" /></td>
                                                        <td>{el?.bookId?.price}</td>
                                                        <td>{el?.purchaserId?.name}</td>
                                                        <td>{el?.paymentStatus}</td>
                                                        <td>{el?.orderStatus}</td>
                                                        <td>{
                                                            el.orderStatus == "Order Placed" ? (
                                                                <>
                                                                    <button
                                                                        title="Deactivate"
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
                                                                </>
                                                            ) : el.orderStatus == "Processing" ? (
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
                                                            ) : el.orderStatus == "Shipped"?(
                                                                <>
                                                                    <button

                                                                        onClick={() => handleStatus(el._id, "Delivered")}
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
                                                                        Delivered
                                                                    </button>
                                                                </>
                                                            ):(
                                                                <>
                                                              <p className='text-danger'>No Action Taken</p>  
                                                                </>
                                                            )
                                                        }</td>
                                                    </tr>

                                                </tbody>

                                            </>
                                        ))
                                    )
                                    }
                                </table>
                                </div>

                            </div>
                        </div>
                    </div>
                </section>
                {/* end catagory section */}
                {/* info section */}

                {/* end info section */}
            </>

        </>
    )
}
