import React, { useEffect, useState } from 'react'
import apiServices from '../APISERVICES/apiServices';
import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';

export default function Profile() {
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

    useEffect(() => {
        let data = {
            _id: sessionStorage.getItem("sellerId")
        }
        apiServices.getsingleSellerData(data)
            .then((res) => {
                setName(res.data.data.name)
                setEmail(res.data.data.email)
                setContact(res.data.data.contact)
                setImage(res.data.data.profileImage)
                setCity(res.data.data.city)
                setState(res.data.data.state)
                setShopName(res.data.data.shopName)
                setPincode(res.data.data.pincode)
                setAddress(res.data.data.address)
            })
    }, [])

    return (
        <>
            <>
                {/* ========= PAGE HEADER / HERO SECTION ========= */}
                <div
                    className="page-header book-hero "
                    style={{
                        backgroundImage: "url('/images/book.jpg')",
                        backgroundSize: "cover", backgroundRepeat: "no-repeat", height: "400px"
                    }}
                >
                    <div className='h-100 w-100 pt-4' style={{ backgroundColor: "rgba(0,0,0,0.7)" }}>
                        <div className="container position-relative text-center text-white mt-5">
                            <h1 className="page-title-text ">Profile</h1>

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
                                        Profile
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

                            <div className="col-md-8 mx-auto">
                                <div
                                    style={{
                                        background: "#fff",
                                        borderRadius: "16px",
                                        boxShadow: "0 12px 35px rgba(0,0,0,0.1)",
                                        overflow: "hidden"
                                    }}
                                >
                                    {/* ===== PROFILE HEADER ===== */}
                                    <div
                                        style={{
                                            background: "linear-gradient(135deg, #000, #444)",
                                            padding: "30px",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "20px",
                                            color: "#fff"
                                        }}
                                    >
                                        <img
                                            src={image}
                                            alt="seller"
                                            style={{
                                                width: "120px",
                                                height: "120px",
                                                borderRadius: "50%",
                                                objectFit: "cover",
                                                border: "4px solid #fff"
                                            }}
                                        />

                                        <div>
                                            <h3 style={{ margin: 0 }}>{name}</h3>
                                            <p style={{ margin: "6px 0", opacity: 0.85 }}>{email}</p>

                                            <span
                                                style={{
                                                    background: "#ffce54",
                                                    color: "#000",
                                                    padding: "5px 14px",
                                                    borderRadius: "20px",
                                                    fontSize: "13px",
                                                    fontWeight: "600"
                                                }}
                                            >
                                                Seller Account
                                            </span>
                                        </div>
                                    </div>

                                    {/* ===== PROFILE DETAILS ===== */}
                                    <div style={{ padding: "28px" }}>
                                        <h5 style={{ marginBottom: "18px" }}>Shop Details</h5>

                                        {/* INFO GRID */}
                                        <div
                                            style={{
                                                display: "grid",
                                                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                                                gap: "20px"
                                            }}
                                        >
                                            <div>
                                                <small style={{ color: "#777" }}>Shop Name</small>
                                                <p style={{ fontWeight: "600" }}>{shopName}</p>
                                            </div>

                                            <div>
                                                <small style={{ color: "#777" }}>Contact</small>
                                                <p style={{ fontWeight: "600" }}>{contact}</p>
                                            </div>

                                            <div>
                                                <small style={{ color: "#777" }}>City</small>
                                                <p style={{ fontWeight: "600" }}>{city}</p>
                                            </div>

                                            <div>
                                                <small style={{ color: "#777" }}>State</small>
                                                <p style={{ fontWeight: "600" }}>{state}</p>
                                            </div>

                                            <div>
                                                <small style={{ color: "#777" }}>Pincode</small>
                                                <p style={{ fontWeight: "600" }}>{pinCode}</p>
                                            </div>
                                        </div>

                                        {/* ADDRESS */}
                                        <div style={{ marginTop: "22px" }}>
                                            <small style={{ color: "#777" }}>Address</small>
                                            <div
                                                style={{
                                                    background: "#f7f7f7",
                                                    padding: "14px",
                                                    borderRadius: "8px",
                                                    marginTop: "6px",
                                                    fontSize: "14px"
                                                }}
                                            >
                                                {address}
                                            </div>
                                        </div>

                                        {/* ACTION BUTTONS */}
                                        <div
                                            style={{
                                                marginTop: "30px",
                                                display: "flex",
                                                gap: "15px",
                                                flexWrap: "wrap"
                                            }}
                                        >
                                            <Link to={"/seller/edit-profile"}>

                                                <button
                                                    style={{
                                                        padding: "10px 22px",
                                                        background: "#000",
                                                        color: "#fff",
                                                        border: "none",
                                                        borderRadius: "8px",
                                                        cursor: "pointer"
                                                    }}
                                                >
                                                    Edit Profile
                                                </button>
                                            </Link>



                                        </div>
                                    </div>
                                </div>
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
