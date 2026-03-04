import React, { useEffect, useState } from 'react'
import apiServices from '../APISERVICES/apiServices';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function TrackExchangeStatus() {

  const { id } = useParams();
  const [orderStatus, setOrderStatus] = useState()

  // Example: backend will return this
  useEffect(() => {
    let data = {
      _id: id
    }
    apiServices.getsingleExchange(data)
      .then((res) => {
        setOrderStatus(res.data.data.orderStatus)
      })
  }, [])
  const steps = ["Request Placed", "Processing", "Shipped", "Delivered"];
  const currentStep = steps.indexOf(orderStatus);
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
              <h1 className="page-title-text ">Track Exchange Order</h1>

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
                    Track Order
                  </li>
                </ul>
              </nav>

            </div>
          </div>

        </div>

        <div className="row">
          <div className="col-12">
            <div style={{ maxWidth: "800px", margin: "40px auto", fontFamily: "Arial" }}>
              <h2>Track Order</h2>
              <p><b>Order ID:</b> {id}</p>


              {/* Progress Bar */}
              <div style={{ position: "relative", marginTop: "40px" }}>
                <div
                  style={{
                    height: "4px",
                    background: "#ddd",
                    position: "absolute",
                    top: "25px",
                    width: "100%"
                  }}
                />


                <div
                  style={{
                    height: "4px",
                    background: "#28a745",
                    position: "absolute",
                    top: "25px",
                    width: `${(currentStep / (steps.length - 1)) * 100}%`
                  }}
                />


                {/* Steps */}
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  {steps.map((step, index) => (
                    <div key={index} style={{ textAlign: "center", width: "25%" }}>
                      <div
                        style={{
                          width: "30px",
                          height: "30px",
                          borderRadius: "50%",
                          margin: "auto",
                          background:
                            index <= currentStep ? "#28a745" : "#ccc",
                          color: "#fff",
                          lineHeight: "30px",
                          fontSize: "14px"
                        }}
                      >
                        ✓
                      </div>
                      <p style={{ marginTop: "8px", fontSize: "14px" }}>{step}</p>
                    </div>
                  ))}
                </div>


                {/* Truck Icon */}
                <div
                  style={{
                    position: "absolute",
                    top: "0",
                    left: `${(currentStep / (steps.length - 1)) * 100}%`,
                    transform: "translateX(-50%) scaleX(-1)",
                    fontSize: "30px"
                  }}
                >
                  🚚
                </div>
              </div>
            </div>
          </div>
        </div>

      </>

    </>
  )
}
