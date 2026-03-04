import React from 'react'

export default function Blog() {
  return (
   <>
 <>
  {/* blog section */}
  <section className="blog_section layout_padding">
    <div className="container">
      <div className="heading_container heading_center">
        <h2>From Our Blog</h2>
      </div>
      <div className="row">
        <div className="col-md-6">
          <div className="box">
            <div className="img-box">
              <img src="images/b1.jpg" alt="" />
              <h4 className="blog_date">
                <span>19 January 2021</span>
              </h4>
            </div>
            <div className="detail-box">
              <h5>Eius, dolor? Vel velit sed doloremque</h5>
              <p>
                Incidunt magni explicabo ullam ipsa quo consequuntur eveniet
                illo? Aspernatur nam dolorem a neque? Esse eaque dolores hic
                debitis cupiditate, ad beatae voluptatem numquam dignissimos ab
                porro
              </p>
              <a href="">Read More</a>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="box">
            <div className="img-box">
              <img src="images/b2.jpg" alt="" />
              <h4 className="blog_date">
                <span>19 January 2021</span>
              </h4>
            </div>
            <div className="detail-box">
              <h5>Minus aliquid alias porro iure fuga</h5>
              <p>
                Officiis veritatis id illo eligendi repellat facilis animi
                adipisci praesentium. Tempore ab provident porro illo ex
                obcaecati deleniti enim sequi voluptas at. Harum veniam eos nisi
                distinctio! Porro, reiciendis eius.
              </p>
              <a href="">Read More</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* end blog section */}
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
</>


   </>
  )
}
