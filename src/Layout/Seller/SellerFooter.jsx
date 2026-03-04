
import React from 'react'

export default function SellerFooter() {
  return (
    <>
      <>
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
  {/* footer section */}
  <footer className="footer_section">
    <div className="container">
      <p>
        © <span id="displayYear" /> All Rights Reserved By
        <a href="https://html.design/">Free Html Templates</a>
      </p>
    </div>
  </footer>
  {/* footer section */}
</>

    </>
  )
}
