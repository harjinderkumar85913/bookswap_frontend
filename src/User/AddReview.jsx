import React, { useEffect, useState } from 'react'

import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { Link, useNavigate, useParams } from 'react-router-dom';
import apiServices from '../APISERVICES/apiServices';
import { FaStar } from 'react-icons/fa';

export default function AddReview() {

    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [reviewMessage, setReviewMessage] = useState("");
    const [sellerId, setSellerId] = useState("")
    const[bookId,setBookId] = useState("")
    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")
    const nav = useNavigate()
    const params = useParams()
    const id = params.id

    useEffect(() => {
        let data = {
            _id: id
        }
        apiServices.getsingleCart(data)
            .then((res) => {
                setSellerId(res.data.data.sellerId)
                 setBookId(res.data.data.bookId)
            })
            .catch((err) =>{
                toast.error(err.message)
            })
    }, [])

    const addData = (e) => {
        e.preventDefault();
        const token = sessionStorage.getItem("token")
        setLoad(true)
        setDisplay("none")
        let data = {
            purchaserId: sessionStorage.getItem("purchaserId"),
            bookId: bookId,
            sellerId: sellerId,
            rating: rating,
            reviewMessage: reviewMessage
        }
        apiServices.addReview(data, { headers: token })
            .then((res) => {
                if (res.data.success) {
                    toast.success(res.data.message);
                    nav("/view-reviews")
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
                            <h1 className="page-title-text ">Add Review</h1>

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
                                        Add Review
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
                                   
                                </div>
                                <form onSubmit={addData}>
                                     <div className='p-3  rounded-5' style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.9)" }}>
                                    <div className="mb-4">
                                        <label className="form-label">Select Rating:</label>
                                        <div className="d-flex align-items-center">
                                            {[...Array(5)].map((_, index) => {
                                                const starValue = index + 1;
                                                return (
                                                    <FaStar
                                                        key={index}
                                                        size={32}
                                                        className="me-2 cursor-pointer"
                                                        color={
                                                            starValue <= (hoverRating || rating)
                                                                ? "#ffc107"
                                                                : "#e4e5e9"
                                                        }
                                                        onClick={() => setRating(starValue)}
                                                        onMouseEnter={() => setHoverRating(starValue)}
                                                        onMouseLeave={() => setHoverRating(0)}
                                                        style={{ transition: "color 200ms" }}
                                                    />
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label">Review Message</label>
                                        <textarea
                                            className="form-control"
                                            rows="4"
                                            required
                                            placeholder="Enter your review..."
                                            value={reviewMessage}
                                    
                                            onChange={(e) => setReviewMessage(e.target.value)}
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
