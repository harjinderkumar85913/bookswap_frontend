import React, { useEffect, useState } from 'react'

import Loader from '../Loader/Loader';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';
import apiServices from '../APISERVICES/apiServices';

export default function UpdateCategory() {

    const [categoryName, setCategoryName] = useState("")
    const [categoryImage, setCatgoryImage] = useState("")
    const [prevImage, setPrevImage] = useState("")
    const [description, setDescription] = useState("")
    const [load, setLoad] = useState(false)
    const [display, setDisplay] = useState("block")
    const nav = useNavigate()
    const params = useParams()
    const id = params.id


    useEffect(() => {
        let data = {
            _id: id
        }
        apiServices.getsingleCategory(data)
            .then((res) => {
                setCategoryName(res.data.data.categoryName)
                setPrevImage(res.data.data.categoryImage)
                setDescription(res.data.data.description)
            })
    }, [])
    const addData = (e) => {
        e.preventDefault();
        const token = sessionStorage.getItem("token")
        setLoad(true)
        setDisplay("none")
        let data = new FormData();
        data.append("categoryName", categoryName)
        data.append("categoryImage", categoryImage)
        data.append("description", description)
         data.append("_id", id)

        apiServices.updateCategoryData(data, { headers: token })
            .then((res) => {
                if (res.data.success) {
                    toast.success(res.data.message);
                    nav("/admin/manage-category")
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
                setLoad(false);
                setDisplay("block");
            });
    };

    return (
        <>
            <>
                {/* contact section */}
                <section className="contact_section layout_padding">
                    <div className="container">
                        <div className="row">
                            {load ? <Loader /> : null}

                            <div className="col-md-6 mx-auto" style={{ display: display }}>
                                <div className="heading_container ">
                                    <h2 className="">Update Category</h2>
                                </div>
                                <form onSubmit={addData}>
                                    <div className='p-3  rounded-5' style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.9)" }}>

                                        <div>
                                            <label>Category Name</label>
                                            <input type="text" required value={categoryName} onChange={(e) => setCategoryName(e.target.value)} placeholder="Email" />
                                        </div>
                                        <div>
                                            <img src={prevImage} height={100} alt="" />
                                        </div>
                                        <div>
                                            <label>Category Image</label>
                                            <input type="file"  onChange={(e) => setCatgoryImage(e.target.files[0])} placeholder="Category Image" />
                                        </div>
                                        <div>
                                            <label>Description</label>
                                            <input
                                                type="text"
                                                className="message-box"
                                                placeholder="Description"
                                                required
                                                value={description} onChange={(e) => setDescription(e.target.value)}
                                            />
                                        </div>




                                        <div className="btn-box">
                                            <button type='submit'>SAVE</button>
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
