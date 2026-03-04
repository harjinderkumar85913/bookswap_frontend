import React, { useEffect, useState } from "react";
import Loader from "../Loader/Loader";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import apiServices from "../APISERVICES/apiServices";

export default function MyRatings() {
  const [data, setData] = useState([]);
  const [load, setLoad] = useState(false);
  const[display,setDisplay] = useState("block")
  const fetchBookData = () => {
    setLoad(true);
    setDisplay("none")
    const payload = {
      purchaserId: sessionStorage.getItem("purchaserId"),
    };

    apiServices
      .getAllReviewData(payload)
      .then((res) => {
        setData(res.data.data);
        setLoad(false);
      })
      .catch((err) => {
        toast.error("Failed to load ratings");
        setLoad(false);
      })
      .finally(() =>{
        setTimeout(() => {
          setLoad(false)
          setDisplay("block")
        }, 500);
      })
  };

  useEffect(() => {
    fetchBookData();
  }, []);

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
          <h1>My Ratings & Reviews</h1>
        
        </div>
      </div>

      {/* RATINGS */}
     {load?<Loader />:null}
     <div className="container" style={{ padding: "40px 0",display:display }}>
  
  {data.length === 0 && !load ? (
    <div
      style={{
        background: "#fff",
        padding: "40px",
        borderRadius: "12px",
        textAlign: "center",
        boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
      }}
    >
      <h4>No reviews submitted yet 😕</h4>
      <Link to="/categories" className="btn btn-dark mt-3">
        Buy & Review Books
      </Link>
    </div>
  ) : (
    data.map((el) => (
      <div
        key={el._id}
        style={{
          display: "flex",
          background: "#fff",
          borderRadius: "14px",
          overflow: "hidden",
          marginBottom: "20px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
        }}
      >
        {/* LEFT RATING BAR */}
        <div
          style={{
            width: "90px",
            background: "#000",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h2 style={{ margin: 0 }}>{el.rating}</h2>
          <span style={{ fontSize: "14px" }}>⭐ Rating</span>
        </div>

        {/* CONTENT */}
        <div style={{ padding: "20px", flex: 1 }}>
          {/* BOOK INFO */}
          <h5 style={{ marginBottom: "5px" }}>
            📚 {el?.bookId?.title}
          </h5>
          <p style={{ margin: "0 0 8px 0", color: "#666" }}>
            ✍️ {el?.bookId?.author}
          </p>

          {/* STARS */}
          <div style={{ fontSize: "18px", marginBottom: "10px" }}>
            {Array.from({ length: el.rating }).map((_, i) => (
              <span key={i}>⭐</span>
            ))}
          </div>

          {/* REVIEW MESSAGE */}
          <div
            style={{
              background: "#f4f4f4",
              padding: "12px",
              borderRadius: "10px",
              fontStyle: "italic",
              marginBottom: "12px",
            }}
          >
            “{el.reviewMessage}”
          </div>

          {/* SELLER FOOTER */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "14px",
              color: "#555",
            }}
          >
            <span>👤 {el?.sellerId?.name}</span>
            <span>📞 {el?.sellerId?.contact}</span>
          </div>
        </div>
      </div>
    ))
  )}
</div>
    </>
  );
}