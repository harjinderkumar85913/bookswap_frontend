import React, { useState } from 'react'

import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import apiServices from '../APISERVICES/apiServices';

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 
   const [load, setLoad] = useState(false)
  const [display, setDisplay] = useState("block")
  const nav = useNavigate()
  const handleLogin = (e) => {
    e.preventDefault();

    let data = {
      email: email,
      password: password,
    };
    setLoad(true)
    setDisplay("none")
    apiServices.login(data)
      .then((res) => {
        if (res.data.success) {

          sessionStorage.setItem("token", res.data.token);
          console.log("TOKEN AFTER LOGIN :", sessionStorage.getItem("token"))
          sessionStorage.setItem("name", res.data.data.name);
          sessionStorage.setItem("userId", res.data.data._id);
          sessionStorage.setItem("userType", res.data.data.userType);
          sessionStorage.setItem("status", res.data.data.status)
          console.log(res.data.data.status)
          if (res.data.data.userType === 1) {
            toast.success(res.data.message);
           
              nav("/admin");
          
          } else if (res.data.data.userType === 2) {
            if (res.data.data.status === "Active") {
              sessionStorage.setItem("sellerId", res.data.data.sellerId);

              toast.success(res.data.message);
             
                nav("/seller");
             
            } else {
              toast.error("You need admin approval! Please wait for approval");
              sessionStorage.removeItem("token")
              setTimeout(() => {
                setLoad(false)
              }, 3000);
            }
          } else if (res.data.data.userType === 3) {
            if (res.data.data.status == "Active") {
              sessionStorage.setItem("purchaserId", res.data.data.purchaserId);
              console.log("Purchaser id is :", sessionStorage.getItem("purchaserId"))
              toast.success(res.data.message);
             
                nav("/");
             
            }
            else {
              toast.error("You need admin approval! Please wait for approval");
                sessionStorage.removeItem("token")
              
            }

          }
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        toast.error(err.message);
        console.log(err)

      })
   .finally(() =>{
   setTimeout(() => {
     setLoad(false)
    setDisplay("block")
   }, 500);
   })
  };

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
            <h1 className="page-title-text ">Login</h1>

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
                 Login
                </li>
              </ul>
            </nav>

          </div>
          </div>
         
        </div>
        {/* contact section */}
        <section className="contact_section layout_padding">
          <div className="container">
            <div className="row">
              {load?<Loader />:null}
              <div className="col-md-6 mx-auto" style={{display:display}}>
               
                <form onSubmit={handleLogin}>
                  <div className='p-3  rounded-5' style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.9)" }}>
                   
                    <div>
                      <label>Email</label>
                      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
                    </div>
                    <div>
                      <label>Password</label>
                      <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
                    </div>
                    
                   
                   
                   
                     
                    <div className="btn-box">
                      <button type='submit'>LOGIN</button>
                    </div>
                  </div>
                </form>
              </div>

            </div>
          </div>
        </section>
        {/* end contact section */}
        {/* info section */}

        {/* end info section */}
      </>


    </>
  )
}
