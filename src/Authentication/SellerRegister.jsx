import React, { useState } from 'react'
import apiServices from '../APISERVICES/apiServices';
import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';

export default function SellerRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState("");
  const [contact, setContact] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [shopName, setShopName] = useState("")
  const [pinCode, setPincode] = useState("");
  const [address, setAddress] = useState("");
  const [load, setLoad] = useState(false)
  const [display, setDisplay] = useState("block")
  const nav = useNavigate()
  const registerHandle = (e) => {
    e.preventDefault();
    let data = new FormData();
    setLoad(true)
    setDisplay("none")
    data.append("name", name);
    data.append("email", email);
    data.append("password", password);
    data.append("contact", contact);

    data.append("profileImage", image);
    data.append("shopName", shopName);
    data.append("city", city);
    data.append("state", state);
    data.append("pincode", pinCode);
    data.append("address", address);

    apiServices.sellerRegister(data)
      .then((res) => {
        if (res.data.success) {
          toast.success(res.data.message);
          nav("/login")
        } else {
          toast.error(res.data.message);
          console.log(res.data.error);
          console.log(res.data.errors);
        }
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoad(false)
        setDisplay("block")
      })
  };

  return (
    <>
      <>
        {/* ========= PAGE HEADER / HERO SECTION ========= */}
        <div
          className="page-header book-hero "
          style={{
            backgroundImage:"url('/images/book.jpg')",
              backgroundSize: "cover", backgroundRepeat: "no-repeat",height:"400px"
          }}
        >
          <div className='h-100 w-100 pt-4' style={{backgroundColor:"rgba(0,0,0,0.7)"}}>
             <div className="container position-relative text-center text-white mt-5">
            <h1 className="page-title-text ">Seller Registration</h1>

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
                  Seller Register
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
              {load ? <Loader /> : null}
              <div className="col-md-6 mx-auto" style={{ display: display }}>
                
                <form onSubmit={registerHandle}>
                  <div className='p-3  rounded-5' style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.9)" }}>
                    <div>
                      <label>Name</label>
                      <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
                    </div>
                    <div>
                      <label>Email</label>
                      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
                    </div>
                    <div>
                      <label>Password</label>
                      <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
                    </div>
                    <div>
                      <label>Image</label>
                      <input type="file" required onChange={(e) => setImage(e.target.files[0])} placeholder="Image" />
                    </div>
                    <div>
                      <label>Contact</label>
                      <input type="text" required maxLength={10} minLength={10} value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Contact" />
                    </div>
                    <div>
                      <label>Shop Name</label>
                      <input type="text" required value={shopName} onChange={(e) => setShopName(e.target.value)} placeholder="Shop Name" />
                    </div>
                    <div>
                      <label>City</label>
                      <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" />
                    </div>
                    <div>
                      <label>State</label>
                      <input type="text" required value={state} onChange={(e) => setState(e.target.value)} placeholder="State" />
                    </div>
                    <div>
                      <label>Pin Code</label>
                      <input type="number" required value={pinCode} onChange={(e) => setPincode(e.target.value)} placeholder="Pin Code" />
                    </div>
                    <div>
                      <label>Address</label>
                      <input
                        type="text"
                        className="message-box"
                        placeholder="Address"
                        value={address} onChange={(e) => setAddress(e.target.value)}
                        required
                      />
                    </div>
                    <div className="btn-box">
                      <button type='submit'>REGISTER</button>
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
