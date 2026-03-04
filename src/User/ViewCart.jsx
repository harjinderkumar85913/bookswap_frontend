import React, { useEffect, useState } from 'react'
import apiServices from '../APISERVICES/apiServices';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Loader from '../Loader/Loader';

export default function ViewCart() {
    const [cartData, setcartData] = useState([]);

    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")
    const nav = useNavigate()

    const fetchCartData = () => {

        let data = {
            purchaserId: sessionStorage.getItem("purchaserId")
        }
        apiServices.getallCartData(data)
            .then((res) => {
                setcartData(res.data.data)
            })
            .catch((err) => {
                console.log(err)
            })
            .finally(() => {
                setTimeout(() => {
                    setLoad(false)
                    setDisplay("block")
                }, 500);
            })
    }
    useEffect(() => {
        fetchCartData()
    }, [])

    const filteredCartData = cartData.filter((el) => {
        return el.status == "Active" && el.paymentStatus == "Pending"
    })

    const groupedCartData = Object.values(
        filteredCartData.reduce((acc, item) => {
            const bookId = item.bookId?._id;

            if (!bookId) return acc;

            if (!acc[bookId]) {
                acc[bookId] = {
                    ...item,
                    quantity: item.quantity || 1,
                    cartIds: [item._id],
                };
            } else {
                acc[bookId].quantity += item.quantity || 1;
                acc[bookId].cartIds.push(item._id);
            }

            return acc;
        }, {})
    );

    const totalPrice = groupedCartData.reduce((sum, item) => {
        return sum + Number(item?.bookId?.price || 0) * item.quantity;
    }, 0);

    const updateCartData = (id, value) => {
        const data = {
            _id: id,
            increment: value
        };

        apiServices.updateCartStatus(data)
            .then((res) => {
                toast.success("Book added to cart");
                fetchCartData();
            })
            .catch((err) => {
                toast.error(
                    err.response?.data?.message || "Cart update failed"
                );
            });
    };

    const handlePayment = () => {
        setLoad(true);

        apiServices
            .pay({
                purchaserId: sessionStorage.getItem("purchaserId"),
            })
            .then((res) => {
                const order = res.data.order;

                const options = {
                    key: "rzp_test_IfhAqGdtgoZXyq",
                    amount: order.amount,
                    currency: "INR",
                    name: "Book Swap",
                    description: "Cart Purchase",
                    order_id: order.id,

                    handler: function () {
                        // 🔥 VERIFY PAYMENT AFTER CHECKOUT
                        apiServices.verifyCartPayment({
                            razorpayOrderId: order.id
                        }).then((verifyRes) => {

                            if (verifyRes.data.status === "Paid") {
                                toast.success("Payment Confirmed 🎉");
                                fetchCartData();
                                nav("/view-orders");
                            } else {
                                toast.info("Payment Pending ⏳ You can retry anytime");
                                fetchCartData();
                            }

                        }).catch(() => {
                            toast.info("Payment Pending ⏳");
                        });
                    },

                    modal: {
                        // 🔥 when user closes payment popup
                        ondismiss: function () {
                            toast.info("Payment Pending ⏳");
                            fetchCartData();
                        }
                    },

                    theme: { color: "#3399cc" },
                };

                const rzp = new window.Razorpay(options);
                rzp.open();
            })
            .catch((err) => {
                console.log("AXIOS ERROR 👉", err);
                toast.error(err.response?.data?.message || "Payment error");
            })
            .finally(() => setLoad(false));
    };

    const updateCartStatus = (id, status) => {
        const data = {
            _id: id,
            status: status
        };

        apiServices.updateCartStatus(data)
            .then((res) => {
                toast.success("Book added to cart");
                fetchCartData();
            })
            .catch((err) => {
                toast.error(
                    err.response?.data?.message || "Cart update failed"
                );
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
                            <h1 className="page-title-text ">View Cart</h1>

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
                                        View Cart
                                    </li>
                                </ul>
                            </nav>

                        </div>
                    </div>

                </div>
                {/* catagory section */}
                <section className="catagory_section layout_padding">
                    <div className="catagory_container">
                        {load ? <Loader /> : null}
                        <div className="container " style={{ display: display }}>

                            <div className="row">
                                {/* LEFT: CART ITEMS */}
                                <div className="col-md-8">
                                    {groupedCartData.length === 0 ? (
                                        <div
                                            style={{
                                                background: "#fff",
                                                padding: "30px",
                                                borderRadius: "12px",
                                                textAlign: "center",
                                                boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
                                            }}
                                        >
                                            <h4>Your cart is empty 🛒</h4>
                                            <Link to="/categories" className="btn btn-dark mt-3">
                                                Continue Shopping
                                            </Link>
                                        </div>
                                    ) : (
                                        groupedCartData.map((el, ind) => (
                                            <div
                                                key={el._id}
                                                style={{
                                                    background: "#fff",
                                                    borderRadius: "12px",
                                                    padding: "16px",
                                                    marginBottom: "15px",
                                                    display: "flex",
                                                    gap: "15px",
                                                    boxShadow: "0 6px 18px rgba(0,0,0,0.08)"
                                                }}
                                            >
                                                {/* IMAGE */}
                                                <img
                                                    src={el?.bookId?.image}
                                                    alt="book"
                                                    style={{
                                                        width: "100px",
                                                        height: "120px",
                                                        objectFit: "cover",
                                                        borderRadius: "8px"
                                                    }}
                                                />

                                                {/* DETAILS */}
                                                <div style={{ flex: 1 }}>
                                                    <h5 style={{ margin: "0 0 6px 0" }}>
                                                        {el?.bookId?.title}
                                                    </h5>
                                                    <p style={{ margin: 0, color: "#666" }}>
                                                        Author: {el?.bookId?.author}
                                                    </p>

                                                    <h6 style={{ marginTop: "10px" }}>
                                                        ₹ {el?.bookId?.price}
                                                    </h6>
                                                    <p style={{ margin: "5px 0", color: "#444" }}>
                                                        Quantity: <strong>{el.quantity}</strong>
                                                    </p>
                                                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "10px" }}>

                                                        {/* IF quantity === 1 → SHOW DELETE */}
                                                        {el.quantity === 1 ? (
                                                            <button
                                                                onClick={() => updateCartStatus(el._id, "Inactive")}
                                                                style={{
                                                                    width: "32px",
                                                                    height: "32px",
                                                                    borderRadius: "6px",
                                                                    border: "1px solid #dc3545",
                                                                    cursor: "pointer",
                                                                    background: "#ffe6e6",
                                                                    color: "#dc3545",
                                                                    fontSize: "16px"
                                                                }}
                                                                title="Remove item"
                                                            >
                                                                🗑️
                                                            </button>
                                                        ) : (
                                                            /* ELSE → SHOW MINUS */
                                                            <button
                                                                onClick={() => updateCartData(el._id, -1)}
                                                                style={{
                                                                    width: "32px",
                                                                    height: "32px",
                                                                    borderRadius: "6px",
                                                                    border: "1px solid #ccc",
                                                                    cursor: "pointer",
                                                                    background: "#f5f5f5"
                                                                }}
                                                            >
                                                                ➖
                                                            </button>
                                                        )}

                                                        {/* QUANTITY */}
                                                        <span style={{ fontWeight: "600", minWidth: "20px", textAlign: "center" }}>
                                                            {el.quantity}
                                                        </span>

                                                        {/* INCREMENT */}
                                                        <button
                                                            onClick={() => updateCartData(el._id, 1)}
                                                            style={{
                                                                width: "32px",
                                                                height: "32px",
                                                                borderRadius: "6px",
                                                                border: "1px solid #ccc",
                                                                cursor: "pointer",
                                                                background: "#f5f5f5"
                                                            }}
                                                        >
                                                            ➕
                                                        </button>

                                                    </div>

                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>

                                {/* RIGHT: ORDER SUMMARY */}
                                <div className="col-md-4">
                                    <div
                                        style={{
                                            background: "#fff",
                                            borderRadius: "12px",
                                            padding: "20px",
                                            boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
                                            position: "sticky",
                                            top: "100px"
                                        }}
                                    >
                                        <h5>Order Summary</h5>
                                        <hr />

                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                marginBottom: "10px"
                                            }}
                                        >
                                            <span>Items</span>
                                            <span><span>
                                                {groupedCartData.reduce((sum, item) => sum + item.quantity, 0)}
                                            </span></span>
                                        </div>

                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                marginBottom: "10px"
                                            }}
                                        >
                                            <span>Subtotal</span>
                                            <span>₹ {totalPrice}</span>
                                        </div>

                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                marginBottom: "10px"
                                            }}
                                        >
                                            <span>Delivery</span>
                                            <span style={{ color: "green" }}>Free</span>
                                        </div>

                                        <hr />

                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                fontWeight: "600",
                                                fontSize: "18px"
                                            }}
                                        >
                                            <span>Total</span>
                                            <span>₹ {totalPrice}</span>
                                        </div>

                                        <button
                                            disabled={!totalPrice}
                                            onClick={handlePayment}
                                            style={{
                                                width: "100%",
                                                marginTop: "20px",
                                                padding: "12px",
                                                background: "#000",
                                                color: "#fff",
                                                border: "none",
                                                borderRadius: "8px",
                                                fontSize: "16px",
                                                cursor: "pointer"
                                            }}
                                        >
                                            Proceed to Checkout
                                        </button>
                                    </div>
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
