import React, { useEffect, useState } from "react";
import apiServices from "../APISERVICES/apiServices";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../Loader/Loader";

export default function MyWishlist() {
  const [wishlistData, setWishlistData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [load, setLoad] = useState(false);
  const [display, setDisplay] = useState("block")
  const nav = useNavigate();

  // 🔹 Fetch wishlist
  const fetchWishlist = async () => {
    setLoad(true)
    setDisplay("none")
    const purchaserId = sessionStorage.getItem("purchaserId");
    if (!purchaserId) {
      toast.error("Login to view wishlist");
      return nav("/login");
    }

    try {
      const res = await apiServices.getWishlist({ purchaserId });

      if (res.data.success) {
        setWishlistData(res.data.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setTimeout(() => {
        setLoad(false)
        setDisplay("block")
        setLoading(false)
      }, 500);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  // 🔹 Remove from wishlist
  const removeWishlist = async (bookId) => {
    const purchaserId = sessionStorage.getItem("purchaserId");

    try {
      const res = await apiServices.addWishlist({ purchaserId, bookId });

      if (res.data.success && res.data.action === "removed") {
        toast.info("Removed from wishlist");
        setWishlistData(prev =>
          prev.filter(item => item.bookId._id !== bookId)
        );
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  // 🔹 Add to cart
  const addCart = (sellerId, bookId) => {
    const purchaserId = sessionStorage.getItem("purchaserId");
    console.log("sellerId is",sellerId)
    console.log("bookId is",bookId)
    if (!purchaserId) {
      toast.error("You need to login");
      return nav("/login");
    }
    if (!sellerId || !bookId) {
      toast.error("Invalid book data");
      return;
    }
    let data = {
      bookId: bookId,
      sellerId: sellerId,
      purchaserId: purchaserId
    }

    apiServices.addCartData(data)
      .then((res) => {
        if (res.data.success) {
          toast.success(res.data.message);
          nav("/view-cart");
        } else {
          toast.error(res.data.message)
          console.log(res.data.error)
        }
      })
      .catch(() => toast.error("Something went wrong"));
  };

  return (
    <>
      {/* HEADER */}
      <div
        style={{
          backgroundImage: "url('/images/book.jpg')",
          backgroundSize: "cover",
          height: "350px",
        }}
      >
        <div
          style={{
            background: "rgba(0,0,0,0.7)",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            flexDirection: "column",
          }}
        >
          <h1>My Wishlists</h1>

        </div>
      </div>
      {load ? <Loader /> : null}
      {/* CONTENT */}
      <section style={{ padding: "60px 0" }}>
        <div className="container" style={{ display: display }}>
          {loading ? (
            <h4 className="text-center">Loading wishlist...</h4>
          ) : wishlistData.length === 0 ? (
            <div style={{ textAlign: "center" }}>

              <h4 style={{ marginTop: "20px" }}>Your wishlist is empty</h4>
              <Link to="/" className="btn btn-danger mt-3">
                Browse Books
              </Link>
            </div>
          ) : (
            <div className="row">
              {wishlistData.map((item) => {
                const book = item.bookId;

                return (
                  <div className="col-md-4 mb-4" key={item._id}>
                    <div
                      style={{
                        background: "#fff",
                        borderRadius: "20px",
                        overflow: "hidden",
                        boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
                        transition: "0.3s",
                        position: "relative"
                      }}
                    >
                      {/* ❌ REMOVE */}
                      <div
                        onClick={() => removeWishlist(book._id)}
                        style={{
                          position: "absolute",
                          top: "12px",
                          right: "12px",
                          width: "40px",
                          height: "40px",
                          background: "#fff",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          boxShadow: "0 5px 15px rgba(0,0,0,0.3)"
                        }}
                      >
                        <i
                          className="bi bi-heart-fill"
                          style={{ color: "red", fontSize: "18px" }}
                        ></i>
                      </div>

                      {/* IMAGE */}
                      <div style={{ height: "240px" }}>
                        <img
                          src={book.image}
                          alt={book.title}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover"
                          }}
                        />
                      </div>

                      {/* DETAILS */}
                      <div style={{ padding: "20px" }}>
                        <h5>{book.title}</h5>
                        <p style={{ fontSize: "14px", color: "#777" }}>
                          <i className="bi bi-person"></i> {book.author} <br />
                          <i className="bi bi-currency-rupee"></i> {book.price}
                        </p>

                        <div style={{ display: "flex", gap: "10px" }}>
                          <button
                            className="btn btn-danger"
                            style={{ flex: 1, borderRadius: "30px" }}
                            onClick={() => addCart(book?.sellerId, book?._id)}
                          >
                            Add to Cart
                          </button>


                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}