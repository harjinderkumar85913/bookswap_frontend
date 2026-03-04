import React, { useEffect, useState } from 'react'
import apiServices from '../APISERVICES/apiServices'
import { toast } from 'react-toastify'

export default function AdminDashboard() {
  const[categoryData,setCategoryData] = useState([])
  const[sellerData,setSellerData] = useState([])
  const[bookData,setBookData] = useState([])
  const[exchangeData,setExchangeData] = useState([])
  const[reviewData,setReviewData] = useState([])
  const[queryData,setQueryData] = useState([])
  useEffect(() =>{

    apiServices.getallCategoryData()
    .then((res) =>{
      setCategoryData(res.data.data.length)
    })
    .catch((err) =>{
      toast.error(err.message)
    })
  },[])

  useEffect(() =>{
    apiServices.getallSellers()
    .then((res) =>{
     setSellerData(res.data.data.length)
    })
    .catch((err) =>{
      toast.error(err.message)
    })
  },[])
   useEffect(() =>{
    apiServices.getallBooksData()
    .then((res) =>{
     setBookData(res.data.data.length)
    })
    .catch((err) =>{
      toast.error(err.message)
    })
  },[])
  useEffect(() =>{
    apiServices.getallExchangeRequest()
    .then((res) =>{
     setExchangeData(res.data.data.length)
    })
    .catch((err) =>{
      toast.error(err.message)
    })
  },[])

  useEffect(() =>{
    apiServices.getAllReviewData()
    .then((res) =>{
     setReviewData(res.data.data.length)
    })
    .catch((err) =>{
      toast.error(err.message)
    })
  },[])


  useEffect(() =>{

   apiServices.getallQueryData()
    .then((res) =>{
      setQueryData(res.data.data.length)
    })
    .catch((err) =>{
      toast.error(err.message)
    })
  },[])
  return (
    <>
      <div className="container mt-5">
        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px",
            fontWeight: "600",
            color: "#333"
          }}
        >
          Admin Dashboard
        </h2>

        <div className="row">
          {/* Card 1 */}
          <div className="col-lg-6 col-md-12 mb-4">
            <div
              style={{
                height: "160px",
                width: "100%",
                backgroundColor: "#ffffff",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
              }}
            >
              <div>
                <h5 style={{ color: "#555", marginBottom: "8px" }}>
                  Total Categories
                </h5>
                <h2 style={{ margin: 0, color: "#000" }}>{categoryData}</h2>
              </div>

              <div
                style={{
                  height: "60px",
                  width: "60px",
                  borderRadius: "50%",
                  backgroundColor: "#0d6efd",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "28px"
                }}
              >
                <i className="bi bi-grid"></i>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-lg-6 col-md-12 mb-4">
            <div
              style={{
                height: "160px",
                width: "100%",
                backgroundColor: "#ffffff",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
              }}
            >
              <div>
                <h5 style={{ color: "#555", marginBottom: "8px" }}>
                  Total Sellers
                </h5>
                <h2 style={{ margin: 0, color: "#000" }}>{sellerData}</h2>
              </div>

              <div
                style={{
                  height: "60px",
                  width: "60px",
                  borderRadius: "50%",
                  backgroundColor: "#198754",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "28px"
                }}
              >
                <i className="bi bi-people-fill"></i>

              </div>
            </div>
          </div>
        </div>

         <div className="row">
          {/* Card 1 */}
          <div className="col-lg-6 col-md-12 mb-4">
            <div
              style={{
                height: "160px",
                width: "100%",
                backgroundColor: "#ffffff",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
              }}
            >
              <div>
                <h5 style={{ color: "#555", marginBottom: "8px" }}>
                  Total Books
                </h5>
                <h2 style={{ margin: 0, color: "#000" }}>{bookData}</h2>
              </div>

              <div
                style={{
                  height: "60px",
                  width: "60px",
                  borderRadius: "50%",
                  backgroundColor: "#0d6efd",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "28px"
                }}
              >
               <i className="bi bi-book"></i>

              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-lg-6 col-md-12 mb-4">
            <div
              style={{
                height: "160px",
                width: "100%",
                backgroundColor: "#ffffff",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
              }}
            >
              <div>
                <h5 style={{ color: "#555", marginBottom: "8px" }}>
                  Total Exchange Requests
                </h5>
                <h2 style={{ margin: 0, color: "#000" }}>{exchangeData}</h2>
              </div>

              <div
                style={{
                  height: "60px",
                  width: "60px",
                  borderRadius: "50%",
                  backgroundColor: "#198754",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "28px"
                }}
              >
                <i className="bi bi-arrow-left-right"></i>

              </div>
            </div>
          </div>
        </div>

        <div className="row">
          {/* Card 1 */}
          <div className="col-lg-6 col-md-12 mb-4">
            <div
              style={{
                height: "160px",
                width: "100%",
                backgroundColor: "#ffffff",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
              }}
            >
              <div>
                <h5 style={{ color: "#555", marginBottom: "8px" }}>
                  Total Reviews
                </h5>
                <h2 style={{ margin: 0, color: "#000" }}>{reviewData}</h2>
              </div>

              <div
                style={{
                  height: "60px",
                  width: "60px",
                  borderRadius: "50%",
                  backgroundColor: "#0d6efd",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "28px"
                }}
              >
                <i className="bi bi-star-fill"></i>

              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-lg-6 col-md-12 mb-4">
            <div
              style={{
                height: "160px",
                width: "100%",
                backgroundColor: "#ffffff",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
              }}
            >
              <div>
                <h5 style={{ color: "#555", marginBottom: "8px" }}>
                  Total Queries
                </h5>
                <h2 style={{ margin: 0, color: "#000" }}>{queryData}</h2>
              </div>

              <div
                style={{
                  height: "60px", 
                  width: "60px",
                  borderRadius: "50%",
                  backgroundColor: "#198754",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "28px"
                }}
              >
                <i className="bi bi-chat-dots-fill"></i>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
