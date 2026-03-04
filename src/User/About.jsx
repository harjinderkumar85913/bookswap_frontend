import React from 'react'
import { Link } from 'react-router-dom'

export default function About() {
  return (
   <>
   <>
     <div
          className="page-header book-hero "
          style={{
            backgroundImage:"url('/images/book.jpg')",
              backgroundSize: "cover", backgroundRepeat: "no-repeat",height:"400px"
          }}
        >
          <div className='h-100 w-100 pt-4' style={{backgroundColor:"rgba(0,0,0,0.7)"}}>
             <div className="container position-relative text-center text-white mt-5">
            <h1 className="page-title-text ">About Us</h1>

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
                  About Us
                </li>
              </ul>
            </nav>

          </div>
          </div>
         
        </div>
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
  
                    
                  </div>
                </div>
              </div>
            </div>
          </section>
  
  {/* end about section */}
  {/* info section */}
  <section className="info_section layout_padding2">
    <div className="container">
      <div className="row">
        <div className="col-md-6 col-lg-3 info-col">
          <div className="info_detail">
            <h4>About Us</h4>
            <p>
              Vitae aut explicabo fugit facere alias distinctio, exem commodi
              mollitia minusem dignissimos atque asperiores incidunt vel
              voluptate iste
            </p>
            <div className="info_social">
              <a href="">
                <i className="fa fa-facebook" aria-hidden="true" />
              </a>
              <a href="">
                <i className="fa fa-twitter" aria-hidden="true" />
              </a>
              <a href="">
                <i className="fa fa-linkedin" aria-hidden="true" />
              </a>
              <a href="">
                <i className="fa fa-instagram" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-3 info-col">
          <div className="info_contact">
            <h4>Address</h4>
            <div className="contact_link_box">
              <a href="">
                <i className="fa fa-map-marker" aria-hidden="true" />
                <span>Location</span>
              </a>
              <a href="">
                <i className="fa fa-phone" aria-hidden="true" />
                <span>Call +01 1234567890</span>
              </a>
              <a href="">
                <i className="fa fa-envelope" aria-hidden="true" />
                <span>demo@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-3 info-col">
          <div className="info_contact">
            <h4>Newsletter</h4>
            <form action="#">
              <input type="text" placeholder="Enter email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="col-md-6 col-lg-3 info-col">
          <div className="map_container">
            <div className="map">
              <div id="googleMap" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* end info section */}
</>

   </>
  )
}
