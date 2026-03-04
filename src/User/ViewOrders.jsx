import React, { useEffect, useState } from "react";
import apiServices from "../APISERVICES/apiServices";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../Loader/Loader";

export default function ViewOrders() {
  const [cartData, setCartData] = useState([]);
  const [load, setLoad] = useState(false);
    const[display,setDisplay] = useState("block")
  const nav = useNavigate();

  const fetchCartData = () => {
    setLoad(true)
    setDisplay("none")
    const data = {
      purchaserId: sessionStorage.getItem("purchaserId"),
    };

    apiServices
      .getallCartData(data)
      .then((res) => setCartData(res.data.data))
      .catch((err) => console.log(err))
      .finally((err) =>{
        setTimeout(() => {
          setLoad(false)
          setDisplay("block")
        }, 500);
      })
  };

  useEffect(() => {
    fetchCartData();
  }, []);

  const orders = cartData.filter(
    (el) => el.status === "Active" && el.paymentStatus === "Paid"
  );

  const getStatusUI = (status) => {
    switch (status) {
      case "Placed":
        return { text: "Order Placed", icon: "📝", color: "#ff9800" };
      case "Shipped":
        return { text: "Shipped", icon: "📦", color: "#2196f3" };
      case "OutForDelivery":
        return { text: "Out for Delivery", icon: "🚚", color: "#673ab7" };
      case "Delivered":
        return { text: "Delivered", icon: "✅", color: "#4caf50" };
      default:
        return { text: "Processing", icon: "⏳", color: "#999" };
    }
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
          <h1>Your Orders</h1>
          <p>Track, review & manage your orders</p>
        </div>
      </div>

      {/* ORDERS */}
      {load?<Loader />:null}
      <div className="container" style={{ padding: "40px 0",display:display }}>
        {orders.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              background: "#fff",
              padding: "40px",
              borderRadius: "12px",
              boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
            }}
          >
            <h4>No orders found 📭</h4>
            <Link to="/categories" className="btn btn-dark mt-3">
              Start Shopping
            </Link>
          </div>
        ) : (
          orders.map((el) => {
            const statusUI = getStatusUI(el.orderStatus);

            return (
              <div
                key={el._id}
                style={{
                  background: "#fff",
                  borderRadius: "14px",
                  padding: "20px",
                  marginBottom: "20px",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                }}
              >
                {/* ORDER HEADER */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "15px",
                  }}
                >
                  <div>
                    <strong>Order ID:</strong> #{el._id.slice(-6)}
                    <br />
                    <span style={{ color: "#777", fontSize: "14px" }}>
                      Ordered on{" "}
                      {new Date(el.createdAt).toDateString()}
                    </span>
                  </div>

                  <div
                    style={{
                      color: statusUI.color,
                      fontWeight: "600",
                    }}
                  >
                    {statusUI.icon} {statusUI.text}
                  </div>
                </div>

                {/* ORDER BODY */}
                <div style={{ display: "flex", gap: "20px" }}>
                  <img
                    src={el?.bookId?.image}
                    alt="book"
                    style={{
                      width: "120px",
                      height: "150px",
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />

                  <div style={{ flex: 1 }}>
                    <h5>{el?.bookId?.title}</h5>
                    <p style={{ margin: 0, color: "#666" }}>
                      Author: {el?.bookId?.author}
                    </p>
                    <p style={{ margin: "6px 0" }}>
                      Seller: {el?.sellerId?.name}
                    </p>

                    <h6>₹ {el?.bookId?.price}</h6>

                    {/* ACTIONS */}
                    <div style={{ marginTop: "10px" }}>
                      <button
                        onClick={() =>
                          nav(`/track-order/${el._id}`)
                        }
                        style={{
                          padding: "8px 14px",
                          background: "#000",
                          color: "#fff",
                          border: "none",
                          borderRadius: "6px",
                          marginRight: "10px",
                        }}
                      >
                        Track Order 🚚
                      </button>

                      {el.orderStatus === "Delivered" && (
                        <Link to={`/review-add/${el._id}`}>
                          <button className="btn btn-outline-primary">
                            Add Review ✍️
                          </button>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </>
  );
}