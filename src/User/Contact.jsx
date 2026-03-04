import React, { useState } from 'react'
import apiServices from '../APISERVICES/apiServices'
import { toast } from 'react-toastify'

export default function Contact() {
 const[name,setName] = useState("")
 const[email,setEmail] = useState("")
 const[subject,setSubject] = useState("")
 const[message,setMessage] = useState("")

 const addData = (e) =>{
  e.preventDefault();
  let data = {
    name:name,
    email:email,
    subject:subject,
    message:message
  }

  apiServices.AddQuery(data)
  .then((res) =>{
    toast.success(res.data.message)
  })
  .catch((err) =>{
    console.log(err)
  })
  
 }
  return (
    <>
    <>
  {/* contact section */}
  <section className="contact_section layout_padding">
    <div className="container">
      <div className="row">
        <div className="col-md-6 ">
          <div className="heading_container ">
            <h2 className="">Contact Us</h2>
          </div>
          <form onSubmit={addData}>
            <div>
              <input type="text" placeholder="Name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <input type="email" placeholder="Email"
               value={email}
              onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <input type="text" placeholder="Subject" 
               value={subject}
              onChange={(e) => setSubject(e.target.value)}
              />
            </div>
            <div>
              <input
                type="text"
                className="message-box"
                placeholder="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <div className="btn-box">
              <button>SEND</button>
            </div>
          </form>
        </div>
        <div className="col-md-6">
          <div className="img-box">
            <img src="images/contact-img.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* end contact section */}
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
