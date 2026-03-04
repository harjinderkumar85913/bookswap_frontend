import React, { useEffect, useState } from 'react'

import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import apiServices from '../APISERVICES/apiServices';

export default function ViewExchangeRequest() {
    const [allData, setAllData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [activeStatus, setActiveStatus] = useState("All"); // UI only

    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")

    const buttonStyle = {
        height: "40px",
        minWidth: "70px",
        marginTop: "10px",
        border: "none",
        borderRadius: "6px",
        color: "#fff",
        fontWeight: "600",
        cursor: "pointer",
    };
    const nav = useNavigate()
    const fetchBookData = () => {
        setLoad(true)
        setDisplay("none")
        let data = {
            purchaserId: sessionStorage.getItem("purchaserId")
        }
        apiServices.getallExchangeRequest(data)
            .then((res) => {
                const result = res.data.data || [];
                setAllData(result);
                setFilteredData(result); // default → ALL
            })

            .catch((err) => {
                toast.error(err)
            })
            .finally(() => {
                setTimeout(() => {
                    setLoad(false)
                    setDisplay("block")
                }, 500);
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
    const handlePayment = (booking) => {
        apiServices.payExchange({ _id: booking._id })
            .then((res) => {
                if (res.data.success) {

                    const order = res.data.order;

                    const options = {
                        key: "rzp_test_IfhAqGdtgoZXyq",
                        amount: order.amount,
                        currency: "INR",
                        name: "Book Swap",
                        description: "Book Exchange Payment",
                        order_id: order.id,

                        handler: function () {
                            // 🔥 VERIFY PAYMENT AFTER CHECKOUT
                            apiServices.verifyExchangePayment({
                                razorpayOrderId: order.id
                            }).then((verifyRes) => {

                                if (verifyRes.data.status === "Paid") {
                                    toast.success("Payment Confirmed 🎉");
                                    fetchCartData();
                                  
                                } else {
                                    toast.info("Payment Pending ⏳ You can retry anytime");
                                    fetchBookData();
                                }

                            }).catch(() => {
                                toast.info("Payment Pending ⏳");
                            });
                        },

                        modal: {
                            // 🔥 when user closes payment popup
                            ondismiss: function () {
                                toast.info("Payment Pending ⏳");
                               fetchBookData();
                            }
                        },


                        prefill: {
                            name: "Harjinder",
                            email: "harjinderkumar85@gmail.com",
                            contact: "2461346234"
                        },
                        theme: {
                            color: "#3399cc"
                        }
                    };

                    const rzp1 = new Razorpay(options);

                    rzp1.on("payment.failed", function (response) {
                        toast.error("Payment failed");
                        console.log(response.error);
                    });

                    rzp1.open();
                }
            })
            .catch((err) => {
                console.error(err);
                toast.error("Payment initiation failed");
            });
    };

    const filterByStatus = (status) => {
        setActiveStatus(status);

        if (status === "All") {
            setFilteredData(allData); // show everything
        } else {
            setFilteredData(
                allData.filter((item) => item.status === status)
            );
        }
    };

    const statusButtons = [
        { label: "All", value: "All" },       // UI only
        { label: "Pending", value: "Pending" },
        { label: "Accepted", value: "Accept" },
        { label: "Rejected", value: "Reject" },
    ];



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
                            <h1 className="page-title-text ">View Exchange Requests</h1>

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
                                        View Exchange Requests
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
                            <div className="col-7">
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        gap: "12px",
                                        marginBottom: "25px",
                                        overflowX: "auto",     // safety for very small screens
                                        whiteSpace: "nowrap", // force single line
                                    }}
                                >
                                    {statusButtons.map((btn) => (
                                        <button
                                            key={btn.label}
                                            onClick={() => filterByStatus(btn.value)}
                                            style={{
                                                flexShrink: 0,     // prevent wrapping
                                                padding: "8px 18px",
                                                borderRadius: "20px",
                                                width: "120px",          // 🔒 fixed width
                                                height: "38px",
                                                border: "none",
                                                cursor: "pointer",
                                                fontWeight: "600",
                                                backgroundColor:
                                                    activeStatus === btn.value ? "#007bff" : "#e0e0e0",
                                                color: activeStatus === btn.value ? "#fff" : "#333",
                                                transition: "0.3s",
                                            }}
                                        >
                                            {btn.label}
                                        </button>
                                    ))}
                                </div>


                            </div>
                            <div className="col-md-12 mx-auto" style={{ display: display }}>
                                <div className="row" style={{ padding: "20px" }}>

                                   
                                        

                                                {!load && filteredData.length === 0 && (
                                                    <p style={{ textAlign: "center", color: "red", fontSize: "18px" }}>
                                                        No exchange requests found
                                                    </p>
                                                )}      

                                                {!load &&
                                                    filteredData.map((el) => (
                                                        <div
                                                            key={el._id}
                                                            className="col-lg-6 col-12"
                                                            style={{ marginBottom: "25px" }}
                                                        >
                                                            <div
                                                                style={{
                                                                    display: "flex",
                                                                    backgroundColor: "#fff",
                                                                    borderRadius: "14px",
                                                                    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                                                                    overflow: "hidden",
                                                                    transition: "0.3s",
                                                                }}
                                                            >
                                                                {/* IMAGE */}
                                                                <div style={{ width: "35%" }}>
                                                                    <img
                                                                        src={el.image}
                                                                        alt="book"
                                                                        style={{
                                                                            width: "100%",
                                                                            height: "100%",
                                                                            objectFit: "cover",
                                                                        }}
                                                                    />
                                                                </div>

                                                                {/* CONTENT */}
                                                                <div style={{ padding: "16px", width: "65%" }}>
                                                                    <h4
                                                                        style={{
                                                                            marginBottom: "5px",
                                                                            color: "#333",
                                                                            fontWeight: "600",
                                                                        }}
                                                                    >
                                                                        {el.title}
                                                                    </h4>

                                                                    <p style={{ margin: "2px 0", color: "#666", fontSize: "14px" }}>
                                                                        <b>Author:</b> {el.author}
                                                                    </p>

                                                                    <p style={{ margin: "2px 0", color: "#666", fontSize: "14px" }}>
                                                                        <b>Condition:</b> {el.condition}
                                                                    </p>

                                                                    <p
                                                                        style={{
                                                                            margin: "6px 0",
                                                                            color: "#555",
                                                                            fontSize: "14px",
                                                                        }}
                                                                    >
                                                                        {el.description}
                                                                    </p>

                                                                    {/* PRICE */}
                                                                    <p style={{ margin: "6px 0", fontSize: "15px" }}>
                                                                        <b>Offered Price:</b>{" "}
                                                                        {el.offeredPrice ? (
                                                                            <span style={{ color: "green", fontWeight: "600" }}>
                                                                                ₹{el.offeredPrice}
                                                                            </span>
                                                                        ) : (
                                                                            <span style={{ color: "red" }}>Not offered yet</span>
                                                                        )}
                                                                    </p>

                                                                    {/* STATUS */}
                                                                    <span
                                                                        style={{
                                                                            display: "inline-block",
                                                                            padding: "4px 10px",
                                                                            borderRadius: "20px",
                                                                            fontSize: "12px",
                                                                            marginBottom: "8px",
                                                                            backgroundColor:
                                                                                el.status === "Accept" ? "#d4edda" : "#fff3cd",
                                                                            color: el.status === "Accept" ? "#155724" : "#856404",
                                                                        }}
                                                                    >
                                                                        {el.status}
                                                                    </span>

                                                                    <br />

                                                                    {/* ACTION */}
                                                                    <div className="d-flex gap-2 align-items-center">

                                                                        {el.status === "Accept" && el.paymentStatus === "Pending" && (
                                                                            <button
                                                                                onClick={() => handlePayment(el)}
                                                                                style={{
                                                                                    ...buttonStyle,
                                                                                    backgroundColor: "#28a745",
                                                                                }}
                                                                            >
                                                                                Pay Now
                                                                            </button>
                                                                        )}

                                                                        <button
                                                                            onClick={() => nav(`/exchange/order/${el._id}`)}
                                                                            style={{
                                                                                ...buttonStyle,
                                                                                backgroundColor: "#000",
                                                                            }}
                                                                        >
                                                                            🚚
                                                                        </button>

                                                                        {el.paymentStatus === "Paid" && (
                                                                            <p style={{ color: "green", fontWeight: "600", marginTop: "10px" }}>
                                                                                ✔ Payment Completed
                                                                            </p>
                                                                        )}

                                                                        {el.status !== "Accept" && (
                                                                            <p
                                                                                style={{
                                                                                    marginTop: "10px",
                                                                                    fontSize: "13px",
                                                                                    color: "#888",
                                                                                }}
                                                                            >
                                                                                Waiting for seller approval
                                                                            </p>
                                                                        )}

                                                                    </div>

                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}

                                        
                                    
                                    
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
