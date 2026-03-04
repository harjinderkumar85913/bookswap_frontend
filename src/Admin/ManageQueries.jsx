import React, { useEffect, useState } from 'react'

import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import apiServices from '../APISERVICES/apiServices';

export default function ManageQueries() {
    const [data, setData] = useState([])
    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")


    const fetchQuery = () => {
        apiServices.getallQueryData()
            .then((res) => {
                setData(res.data.data)
            })
            .catch((err) => {
                toast.error(err)
            })
    }

    useEffect(() => {
        fetchQuery();
    }, [])


    const handleStatus = (id, status) => {
        setLoad(true)
        setDisplay("none")
        let data = {
            _id: id,
            status: status
        }
        apiServices.updateCategoryStatus(data)
            .then((res) => {
                toast.success(res.data.message);
                fetchCategoryData()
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
                            <h1 className="page-title-text ">Manage Queries</h1>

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
                                        Manage Queries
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
                            <div className="col-md-12 mx-auto table-responsive" style={{ display: display, boxShadow: "0 4px 8px rgba(0, 0, 0, 0.9)" }}>

                                <table class="table table-bordered  w-100 mx-auto">
                                    <thead>
                                        <tr>
                                            <th scope="col">Sr No</th>
                                            <th scope="col"> Name</th>
                                            <th scope="col">Email</th>
                                            <th scope="col">Subject</th>

                                            <th scope="col">Message</th>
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
                                                        <td>{el.subject}</td>

                                                        <td>{el.message}</td>
                                                        <td style={{ textAlign: "center" }}>
                                                            
                                                             <a
                        href={`https://mail.google.com/mail/?view=cm&to=${el.email}&su=Replying to your enquiry&body=Hi ${el.name},`}
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                                                                <button
                                                                    title="Activate"
                                                                   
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
                                                                    Reply
                                                                </button>
                                                    
                                                        </a>
                                                            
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
