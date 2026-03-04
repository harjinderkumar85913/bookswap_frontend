import React, { useEffect, useState } from 'react'
import apiServices from '../APISERVICES/apiServices';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Loader from '../Loader/Loader';

export default function ViewCategoryBooks() {

    const [bookData, setBookData] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [wishlistLoaded, setWishlistLoaded] = useState(false);
    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")
    const nav = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        setLoad(true)
        setDisplay("none")
        let data = { categoryId: id };

        apiServices.getallBooksData(data)
            .then((res) => setBookData(res.data.data))
            .catch((err) => console.log(err))
            .finally(() =>{
                setTimeout(() => {
                   setLoad(false)
                   setDisplay("block") 
                }, 500);
            })
    }, [id]);

    const filteredBooks = bookData.filter(el => el.status === "Active");

    // 🔹 Add to cart
    const addCart = (sellerId, bookId) => {
        const purchaserId = sessionStorage.getItem("purchaserId");

        if (!purchaserId) {
            toast.error("You need to login");
            return nav("/login");
        }

        apiServices.addCartData({ purchaserId, sellerId, bookId })
            .then((res) => {
                if (res.data.success) {
                    toast.success(res.data.message);
                    nav("/view-cart");
                } else {
                    toast.error(res.data.message);
                }
            })
            .catch(() => toast.error("Something went wrong"));
    };


    const fetchWishlist = async () => {
        const purchaserId = sessionStorage.getItem("purchaserId");
        if (!purchaserId) return;

        try {
            let data = {
                purchaserId:purchaserId
            }
            const res = await apiServices.getWishlist(data);

            if (res.data.success) {
                const wishlistIds = res.data.data
                    .filter(item => item.bookId)
                    .map(item => item.bookId._id.toString());

                setWishlist(wishlistIds);
                setWishlistLoaded(true);
            }
            console.log(wishlist)
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchWishlist();
    }, []);
    // 🔹 Wishlist toggle
    const toggleWishlist = async (bookId) => {
        const purchaserId = sessionStorage.getItem("purchaserId");
        if (!purchaserId) {
            toast.error("Login to use wishlist");
            return nav("/login");
        }

        const bookIdStr = bookId.toString();

        try {
            const res = await apiServices.addWishlist({ purchaserId, bookId });

            if (!res.data.success) {
                return toast.error(res.data.message);
            }
            if (res.data.action== "removed") {
                toast.info(res.data.message)
            } 
            else{
                toast.success(res.data.message)
            }
            setWishlist(prev =>
                res.data.action === "added"
                    ? [...prev, bookIdStr]
                    : prev.filter(id => id !== bookIdStr)
            );
        } catch {
            toast.error("Something went wrong");
        }
    };

    return (
        <>
            {/* HEADER */}
            <div
                style={{
                    backgroundImage: "url('/images/book.jpg')",
                    backgroundSize: "cover",
                    height: "400px"
                }}
            >
                <div style={{ background: "rgba(0,0,0,0.7)", height: "100%" }}>
                    <div className="container text-center text-white pt-5">
                        <h1>Books</h1>
                        <nav>
                            <Link to="/" style={{ color: "#fff" }}>Home</Link> ›
                            <span style={{ color: "#ffce54" }}> Books</span>
                        </nav>
                    </div>
                </div>
            </div>

            {/* BOOK LIST */}
            <section className="layout_padding">
                {load?<Loader />:null}
                <div className="container" style={{display:display}}>
                    <div className="row">

                        {filteredBooks.map((el) => (
                            <div className="col-sm-6 col-md-4 mb-4" key={el._id}>
                                <div
                                    style={{
                                        background: "#fff",
                                        borderRadius: "18px",
                                        boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
                                        overflow: "hidden",
                                        position: "relative",
                                        transition: "0.4s"
                                    }}
                                >

                                    {/* ❤️ WISHLIST ICON */}
                                    <div
                                        onClick={() => toggleWishlist(el._id)}
                                        style={{
                                            position: "absolute",
                                            top: "12px",
                                            right: "12px",
                                            width: "42px",
                                            height: "42px",
                                            borderRadius: "50%",
                                            background: "#fff",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            cursor: "pointer",
                                            boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
                                            zIndex: 2
                                        }}
                                    >
                                        <i
                                            className={
                                                wishlist.includes(el._id.toString())
                                                    ? "bi bi-heart-fill"
                                                    : "bi bi-heart"
                                            }
                                            style={{
                                                fontSize: "18px",
                                                color: wishlist.includes(el._id.toString())
                                                    ? "red"
                                                    : "#333"
                                            }}
                                        ></i>
                                    </div>

                                    {/* IMAGE */}
                                    <div style={{ height: "230px", overflow: "hidden" }}>
                                        <img
                                            src={el.image}
                                            alt={el.title}
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                                transition: "0.4s"
                                            }}
                                        />
                                    </div>

                                    {/* DETAILS */}
                                   <div style={{ padding: "18px" }}>
                                                        <h5
                                                            style={{
                                                                fontSize: "18px",
                                                                fontWeight: "700",
                                                                color: "#333",
                                                                marginBottom: "8px"
                                                            }}
                                                        >
                                                            <i className="bi bi-card-heading"></i> {el.title}
                                                        </h5>

                                                        <div
                                                            style={{
                                                                fontSize: "14px",
                                                                color: "#666",
                                                                display: "flex",
                                                                flexWrap: "wrap",
                                                                gap: "12px",
                                                                marginBottom: "10px"
                                                            }}
                                                        >
                                                            <span>
                                                                <i className="bi bi-person"></i> {el.author}
                                                            </span>
                                                            <span>
                                                                <i className="bi bi-cash"></i> ₹{el.price}
                                                            </span>
                                                            <span>
                                                                <i className="bi bi-sliders"></i> {el.condition}
                                                            </span>
                                                        </div>

                                                        <p
                                                            style={{
                                                                fontSize: "14px",
                                                                color: "#555",
                                                                lineHeight: "1.6",
                                                                minHeight: "60px"
                                                            }}
                                                        >
                                                            {el.description}
                                                        </p>

                                        {/* BUTTONS */}
                                        <div style={{ display: "flex", gap: "10px" }}>
                                            <button
                                                className="btn btn-primary"
                                                style={{ flex: 1, borderRadius: "20px" }}
                                                onClick={() => addCart(el.sellerId?._id, el._id)}
                                            >
                                                Add to Cart
                                            </button>

                                            <button
                                                className="btn btn-outline-secondary"
                                                style={{ flex: 1, borderRadius: "20px" }}
                                                onClick={() => {
                                                    {
                                                        const purchaserId = sessionStorage.getItem("purchaserId")
                                                        if (!purchaserId) {
                                                            toast.error("You need to login");
                                                            return nav("/login");
                                                        }
                                                        nav("/add-exchange/" + el._id)
                                                    }
                                                }
                                                }
                                            >
                                                Exchange
                                            </button>
                                             <button
                                                className="btn btn-outline-secondary"
                                                style={{ flex: 1, borderRadius: "20px" }}
                                                onClick={() => {
                                                    {
                                                       
                                                        nav("/bookreviews/" + el._id)
                                                    }
                                                }
                                                }
                                            >
                                               Reviews
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>
        </>
    );
}