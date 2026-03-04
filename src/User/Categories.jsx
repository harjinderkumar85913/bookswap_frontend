import React, { useEffect, useState } from 'react'
import apiServices from '../APISERVICES/apiServices';
import { Link, useNavigate } from 'react-router-dom';
import Loader from '../Loader/Loader';

export default function Categories() {
  const [categoryData, setCategoryData] = useState([]);

  const [load, setLoad] = useState(false)
  const [display, setDisplay] = useState("block")
  const nav = useNavigate()

  useEffect(() => {
    setLoad(true)
    setDisplay("none")
    apiServices.getallCategoryData()
      .then((res) => {
        setCategoryData(res.data.data)
      })
      .catch((err) => {
        console.log(err)
      })
      .finally(() =>{
        setTimeout(() => {
          setLoad(false)
          setDisplay("block")
        }, 500);
      })
  },[])

  const filteredCategory = categoryData.filter((el) => {
    return el.status == "Active"
  })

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
              <h1 className="page-title-text ">View Categories</h1>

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
                    View Categories
                  </li>
                </ul>
              </nav>

            </div>
          </div>

        </div>
        {/* catagory section */}
        <section className="catagory_section layout_padding">
          <div className="catagory_container">
             {load?<Loader />:null}
            <div className="container " style={{display:display}}>
               
              <div className="row" >
                {
                  filteredCategory?.map((el) => (
                    <>
                      <div className="col-sm-6 col-md-4 mb-4">
                        <Link
                          to={"/categories-books/" + el._id}
                          style={{ textDecoration: "none" }}
                        >
                          <div
                            style={{
                              background: "linear-gradient(135deg, #ffffff, #f5f7fa)",
                              borderRadius: "20px",
                              overflow: "hidden",
                              boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
                              transition: "all 0.4s ease",
                              cursor: "pointer",
                              height: "100%"
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = "translateY(-10px)";
                              e.currentTarget.style.boxShadow =
                                "0 25px 45px rgba(0,0,0,0.25)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = "translateY(0)";
                              e.currentTarget.style.boxShadow =
                                "0 15px 35px rgba(0,0,0,0.15)";
                            }}
                          >
                            {/* IMAGE */}
                            <div style={{ width: "100%", height: "200px", overflow: "hidden" }}>
                              <img
                                src={el.categoryImage}
                                alt={el.categoryName}
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  transition: "transform 0.4s ease"
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.transform = "scale(1.08)";
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.transform = "scale(1)";
                                }}
                              />
                            </div>

                            {/* TEXT */}
                            <div style={{ padding: "20px", textAlign: "center" }}>
                              <h5
                                style={{
                                  fontSize: "20px",
                                  fontWeight: "700",
                                  color: "#333",
                                  marginBottom: "10px"
                                }}
                              >
                                {el.categoryName}
                              </h5>

                              <p
                                style={{
                                  fontSize: "14px",
                                  color: "#666",
                                  lineHeight: "1.6"
                                }}
                              >
                                {el.description}
                              </p>
                            </div>
                          </div>
                        </Link>
                      </div>


                    </>
                  ))
                }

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
