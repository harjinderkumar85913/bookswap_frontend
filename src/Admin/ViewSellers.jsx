import React, { useEffect, useState } from 'react'

import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import apiServices from '../APISERVICES/apiServices';

export default function ViewSellers() {
    const [data, setData] = useState([])
    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")


    const fetchSellerData = () => {
        apiServices.getallSellers()
            .then((res) => {
                setData(res.data.data)
            })
            .catch((err) => {
                toast.error(err)
            })
    }

    useEffect(() => {
        fetchSellerData();
    }, [])


    const handleStatus = (id, status, userId) => {
        setLoad(true);
        setDisplay("none")
        let data = {
            _id: id,
            status: status
        }
        apiServices.updateSellerStatus(data)
            .then((res) => {
               
                fetchSellerData();
            })
            .catch((err) => {
                toast.error(err)
            })
        let data1 = {
            _id: userId,
            status: status
        }
        apiServices.updateUserStatus(data1)
            .then((res) => {
                 toast.success(res.data.message);
                fetchSellerData();
            })
            .catch((err) => {
                toast.error(err)
            })
            .finally(() => {
                setTimeout(() => {
                    setLoad(false)
                    setDisplay("block")
                }, 1000);
            })
    }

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
                            <h1 className="page-title-text ">Manage Sellers</h1>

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
                                        Manage Sellers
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
                            <div className="col-md-12 mx-auto" style={{ display: display, boxShadow: "0 4px 8px rgba(0, 0, 0, 0.9)" }}>

                                <table class="table table-bordered table-responsive">
                                    <thead>
                                        <tr>
                                            <th scope="col">Sr No</th>
                                            <th scope="col">Name</th>
                                            <th scope="col">Email</th>
                                            <th scope="col">Contact</th>
                                            <th scope="col">Profile Image</th>
                                            <th scope="col">Shop Name</th>
                                            <th scope="col">Pin Code</th>
                                            <th scope="col">City</th>
                                            <th scope="col">State</th>
                                            <th scope="col">Address</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            data?.map((el, index) => (
                                                <>
                                                    <tr>
                                                        <td>{index + 1}</td>
                                                        <td>{el.name}</td>
                                                        <td>{el.email}</td>
                                                        <td>{el.contact}</td>
                                                        <td><img src={el.profileImage} style={{height:"70px",width:"70px",borderRadius:"50%"}} alt="" /></td>
                                                        <td>{el.shopName}</td>
                                                        <td>{el.pincode}</td>
                                                        <td>{el.city}</td>
                                                        <td>{el.state}</td>
                                                        <td>{el.address}</td>
                                                        <td>{el.status}</td>
                                                        <td style={{ textAlign: "center" }}>
                                                            {el.status === "Active" ? (
                                                                <button
                                                                    title="Deactivate"
                                                                    onClick={() => handleStatus(el._id, "Inactive",el.userId)}
                                                                    style={{
                                                                        height: "40px",
                                                                        width: "40px",
                                                                        marginRight: "6px",
                                                                        border: "1px solid #dc3545",
                                                                        backgroundColor: "#dc3545",
                                                                        color: "#fff",
                                                                        borderRadius: "4px",
                                                                        display: "inline-flex",
                                                                        alignItems: "center",
                                                                        justifyContent: "center",
                                                                        cursor: "pointer"
                                                                    }}
                                                                >
                                                                    <i className="bi bi-ban"></i>
                                                                </button>
                                                            ) : (
                                                                <button
                                                                    title="Activate"
                                                                    onClick={() => handleStatus(el._id, "Active",el.userId)}
                                                                    style={{
                                                                        height: "40px",
                                                                        width: "40px",
                                                                        marginRight: "6px",
                                                                        border: "1px solid #28a745",
                                                                        backgroundColor: "#28a745",
                                                                        color: "#fff",
                                                                        borderRadius: "4px",
                                                                        display: "inline-flex",
                                                                        alignItems: "center",
                                                                        justifyContent: "center",
                                                                        cursor: "pointer"
                                                                    }}
                                                                >
                                                                    <i className="bi bi-check-circle"></i>
                                                                </button>
                                                            )}

                                                           
                                                        </td>


                                                    </tr>
                                                </>
                                            ))
                                        }

                                    </tbody>
                                </table>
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
