import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import apiServices from '../APISERVICES/apiServices';

export default function Home() {
  const [categoryData, setCategoryData] = useState([]);

  const [load, setLoad] = useState(false)
  const [display, setDisplay] = useState("block")
  const nav = useNavigate()

  useEffect(() => {
    apiServices.getallCategoryData()
      .then((res) => {
        setCategoryData(res.data.data)
      })
      .catch((err) => {
        console.log(err)
      })
  })

  const filteredCategory = categoryData.filter((el) => {
    return el.status == "Active"
  })
  return (
    <>
      <>
        {/* slider section */}
        <section className="slider_section">
          <div id="customCarousel1" className="carousel slide" data-ride="carousel">
            <div className="carousel-inner">

              {/* Slide 1 */}
              <div className="carousel-item active">
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-md-6">
                      <div
                        className="detail-box"
                        style={{
                          background: "linear-gradient(135deg, #667eea, #764ba2)",
                          padding: "40px",
                          borderRadius: "22px",
                          color: "#fff",
                          boxShadow: "0 25px 45px rgba(0,0,0,0.25)"
                        }}
                      >
                        <span
                          className="badge"
                          style={{
                            background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
                            color: "#222",
                            padding: "7px 18px",
                            borderRadius: "20px",
                            fontWeight: "700",
                            display: "inline-block",
                            marginBottom: "18px"
                          }}
                        >
                          BookSwap
                        </span>

                        <h1 style={{ fontSize: "48px", fontWeight: "800", lineHeight: "1.2" }}>
                          <span
                            style={{
                              background: "linear-gradient(135deg, #ffe259, #ffa751)",
                              WebkitBackgroundClip: "text",
                              WebkitTextFillColor: "transparent"
                            }}
                          >
                            Swap
                          </span>{" "}
                          Books <br /> With Ease
                        </h1>

                        <p style={{ fontSize: "16px", lineHeight: "1.7", color: "#f1f1f1" }}>
                          Exchange books you’ve already read with other readers.
                          Save money and keep your reading journey going.
                        </p>

                        <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
                          <Link
                            to={"/categories"}
                            style={{
                              background: "linear-gradient(135deg, #ff512f, #f09819)",
                              color: "#fff",
                              padding: "13px 30px",
                              borderRadius: "30px",
                              fontWeight: "700",
                              textDecoration: "none"
                            }}
                          >
                            Start Swapping
                          </Link>

                          <Link
                            to={"/books"}
                            style={{
                              border: "2px solid #fff",
                              color: "#fff",
                              padding: "13px 30px",
                              borderRadius: "30px",
                              fontWeight: "700",
                              textDecoration: "none"
                            }}
                          >
                            Browse Books
                          </Link>
                        </div>
                      </div>

                    </div>
                    <div className="col-md-6 text-center">
                      <div className="img-box">
                        <img src="images/b1.jpg" alt="Swap Books" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide 2 */}
              <div className="carousel-item">
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-md-6">
                      <div
                        className="detail-box"
                        style={{
                          background: "linear-gradient(135deg, #11998e, #38ef7d)",
                          padding: "40px",
                          borderRadius: "22px",
                          color: "#fff",
                          boxShadow: "0 25px 45px rgba(0,0,0,0.25)"
                        }}
                      >
                        <span
                          style={{
                            background: "#fff",
                            color: "#11998e",
                            padding: "7px 18px",
                            borderRadius: "20px",
                            fontWeight: "700",
                            display: "inline-block",
                            marginBottom: "18px"
                          }}
                        >
                          Buy
                        </span>

                        <h1 style={{ fontSize: "48px", fontWeight: "800" }}>
                          Buy Books <br /> At Best Prices
                        </h1>

                        <p style={{ fontSize: "16px", lineHeight: "1.7" }}>
                          Purchase new or pre-owned books at affordable prices
                          directly from other readers.
                        </p>

                        <Link
                          to={"/books"}
                          style={{
                            background: "#fff",
                            color: "#11998e",
                            padding: "13px 30px",
                            borderRadius: "30px",
                            fontWeight: "700",
                            textDecoration: "none",
                            display: "inline-block",
                            marginTop: "20px"
                          }}
                        >
                          Buy Now
                        </Link>
                      </div>

                    </div>
                    <div className="col-md-6 text-center">
                      <div className="img-box">
                        <img src="images/b2.jpg" alt="Buy Books" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide 3 */}
              <div className="carousel-item">
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-md-6">
                      <div
                        className="detail-box"
                        style={{
                          background: "linear-gradient(135deg, #ff512f, #dd2476)",
                          padding: "40px",
                          borderRadius: "22px",
                          color: "#fff",
                          boxShadow: "0 25px 45px rgba(0,0,0,0.25)"
                        }}
                      >
                        <span
                          style={{
                            background: "#fff",
                            color: "#dd2476",
                            padding: "7px 18px",
                            borderRadius: "20px",
                            fontWeight: "700",
                            display: "inline-block",
                            marginBottom: "18px"
                          }}
                        >
                          Discover
                        </span>

                        <h1 style={{ fontSize: "48px", fontWeight: "800" }}>
                          Discover & <br /> Read More
                        </h1>

                        <p style={{ fontSize: "16px", lineHeight: "1.7" }}>
                          Explore books shared by real readers.
                          Swap or buy your next favorite book today.
                        </p>

                        <a
                          to={"/books"}
                          style={{
                            background: "#fff",
                            color: "#dd2476",
                            padding: "13px 30px",
                            borderRadius: "30px",
                            fontWeight: "700",
                            textDecoration: "none",
                            display: "inline-block",
                            marginTop: "20px"
                          }}
                        >
                          Explore Books
                        </a>
                      </div>

                    </div>
                    <div className="col-md-6 text-center">
                      <div className="img-box">
                        <img src="/images/slider-img.png" alt="Discover Books" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Controls */}
            <div className="carousel_btn_box">
              <a className="carousel-control-prev" href="#customCarousel1" data-slide="prev">
                <i className="fa fa-angle-left" />
              </a>
              <a className="carousel-control-next" href="#customCarousel1" data-slide="next">
                <i className="fa fa-angle-right" />
              </a>
            </div>
          </div>
        </section>


        {/* end slider section */}
        {/* catagory section */}
        <section className="catagory_section layout_padding">
          <div className="catagory_container">
            <div className="container ">
              <div className="heading_container heading_center">
                <h2>Books Categories</h2>
                <p>
                  There are many variations of passages of Lorem Ipsum available, but
                  the majority have suffered alteration
                </p>
              </div>
              <div className="row">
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
        {/* about section */}
        <section className="about_section layout_padding">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="img-box">
                  <img src="images/about-img.png" alt="About BookSwap" />
                </div>
              </div>

              <div className="col-md-6">
                <div className="detail-box">
                  <div className="heading_container">
                    <h2>About BookSwap</h2>
                  </div>

                  <p>
                    BookSwap is a community-driven platform that makes sharing books simple,
                    affordable, and sustainable. Instead of buying new books every time,
                    users can exchange, lend, or discover books from others who share the
                    same passion for reading.
                  </p>

                  <p>
                    Our goal is to connect readers, reduce waste, and give every book a
                    second life. Whether you’re a student, a casual reader, or a book lover,
                    BookSwap helps you explore new titles while building a stronger reading
                    community.
                  </p>

                  <Link to={"/about"}>Read More</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* end about section */}
        {/* client section */}

        {/* end client section */}
        {/* blog section */}

        {/* end blog section */}
        {/* contact section */}

        {/* end contact section */}
        {/* info section */}
      
        {/* end info section */}
      </>

    </>
  )
}
