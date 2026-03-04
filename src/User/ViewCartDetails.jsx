import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import apiServices from "../APISERVICES/apiServices";
import { toast } from "react-toastify";

export default function ViewCartDetails() {
    const { id } = useParams();

    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [condition, setCondition] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");

    const [paymentStatus, setPaymentStatus] = useState("");
    const [razorpayOrderId, setRazorpayOrderId] = useState(null);
    const [loading, setLoading] = useState(false);

    /* ================= FETCH CART DETAILS ================= */
    const fetchCartData = () => {
        apiServices
            .getsingleCart({ _id: id })
            .then((res) => {
                const cart = res.data.data;

                setTitle(cart.bookId?.title);
                setAuthor(cart.bookId?.author);
                setCondition(cart.bookId?.condition);
                setPrice(cart.bookId?.price);
                setDescription(cart.bookId?.description);
                setImage(cart.bookId?.image);

                setPaymentStatus(cart.paymentStatus);
                setRazorpayOrderId(cart.razorpayOrderId);
            })
            .catch((err) => {
                toast.error("Failed to load cart details");
                console.error(err);
            });
    };

    useEffect(() => {
        fetchCartData();
    }, []);

    /* ================= HANDLE PAYMENT ================= */
    const handlePayment = (cart) => {
        if (razorpayOrderId) {
            toast.info("Payment already initiated or completed");
            return;
        }

        setLoading(true);

        apiServices
            .pay({ _id: cart._id })
            .then((res) => {
                if (!res.data.success) {
                    toast.error("Payment initiation failed");
                    setLoading(false);
                    return;
                }

                const order = res.data.order;

                const options = {
                    key: "rzp_test_IfhAqGdtgoZXyq", // move to .env
                    amount: order.amount,
                    currency: order.currency,
                    name: "Book Swap",
                    description: "Book Purchase",
                    order_id: order.id,

                    handler: function (response) {
                        toast.success("Payment Successful!");

                        // 🔥 IMMEDIATE UI UPDATE
                        setPaymentStatus("Paid");
                        setRazorpayOrderId(response.razorpay_order_id);

                        // 🔁 BACKEND CONFIRMATION
                        fetchCartData();
                    },

                    prefill: {
                        name: "Harjinder",
                        email: "harjinderkumar85@gmail.com",
                        contact: "2461346234",
                    },

                    theme: {
                        color: "#3399cc",
                    },
                };

                const rzp1 = new window.Razorpay(options);

                rzp1.on("payment.failed", function (response) {
                    toast.error(response.error.description);
                });

                rzp1.open();
            })
            .catch((err) => {
                toast.error("Payment initiation error");
                console.error(err);
            })
            .finally(() => setLoading(false));
    };

    /* ================= PAYMENT CONDITIONS ================= */
    const isPaymentDone =
        paymentStatus === "Paid" || razorpayOrderId !== null;

    return (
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
                            <h1 className="page-title-text ">View Cart Details</h1>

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
                                        View Cart Details
                                    </li>
                                </ul>
                            </nav>

                        </div>
                    </div>

                </div>
            <section className="blog_section layout_padding">
                <div className="container">
                   
                    <div className="row">
                        <div className="col-md-6 mx-auto">
                            <div className="box">
                                <div className="img-box">
                                    <img src={image} alt="book" />
                                    <h4 className="blog_date">
                                        <span>{price} Rs</span>
                                    </h4>
                                </div>

                                <div className="detail-box">
                                    <h5>{title}</h5>

                                    <div className="mb-3">
                                        <i className="bi bi-person"></i> {author}
                                        <i className="bi bi-cash ms-4"></i> {price}
                                        <i className="bi bi-sliders ms-4"></i> {condition}
                                    </div>

                                    <p>{description}</p>

                                    {/* ===== PAYMENT STATUS ===== */}
                                    {isPaymentDone && (
                                        <p className="text-success fw-bold">
                                            ✔ Payment Completed
                                        </p>
                                    )}

                                    {/* ===== PURCHASE BUTTON ===== */}
                                    {!isPaymentDone && (
                                        <button
                                            className="btn btn-primary"
                                            onClick={() => handlePayment({ _id: id })}
                                            disabled={loading}
                                        >
                                            {loading ? "Processing..." : "Purchase"}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
