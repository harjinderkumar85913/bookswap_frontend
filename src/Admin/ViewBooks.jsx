import React, { useEffect, useState } from 'react'

import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import apiServices from '../APISERVICES/apiServices';

export default function ViewBooks() {
    const [data, setData] = useState([])
    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")


    const fetchBookData = () => {
       
        apiServices.getallBooksData()
            .then((res) => {
                setData(res.data.data)
            })
            .catch((err) => {
                toast.error(err)
            })
    }

    useEffect(() => {
        fetchBookData();
    }, [])


    const handleStatus = (id, status) => {
        let data = {
            _id: id,
            status: status
        }
        apiServices.updateBookStatus(data)
            .then((res) => {
                toast.success(res.data.message);
                fetchBookData()
            })
            .catch((err) => {
                toast.error(err)
            })
    }

    return (
        <>
            <>
                {/* contact section */}
                <section className="contact_section layout_padding">
                    <div className="container">
                        <div className="row">
                            {load ? <Loader /> : null}
                            <div className="col-md-12 mx-auto" style={{ display: display, boxShadow: "0 4px 8px rgba(0, 0, 0, 0.9)" }}>
                                <div className='table-responsive'>
                                    <table class="table table-bordered  w-100 mx-auto">
                                        <thead>
                                            <tr>
                                                <th scope="col">Sr No</th>
                                                <th scope="col">Title</th>
                                                <th scope="col">Author</th>
                                                <th scope="col">Price</th>
                                                <th scope="col">Category</th>
                                                <th scope="col">Condition</th>
                                                <th scope="col">Description</th>
                                                <th scope="col">Image</th>

                                                <th scope="col">Status</th>
                                               
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                data?.map((el, index) => (
                                                    <>
                                                        <tr>
                                                            <td>{index + 1}</td>
                                                            <td>{el.title}</td>
                                                            <td>{el.author}</td>
                                                            <td>{el.price}</td>
                                                            <td>{el.categoryId?.categoryName}</td>
                                                            <td>{el.condition}</td>
                                                            <td>{el.description}</td>
                                                            <td><img src={el.image} height={100} alt="" /></td>
                                                            <td>{el.status}</td>

                                                            

                                                        </tr>
                                                    </>
                                                ))
                                            }

                                        </tbody>
                                    </table>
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
