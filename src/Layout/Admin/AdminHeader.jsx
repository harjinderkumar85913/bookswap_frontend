import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';

export default function AdminHeader() {

  const nav = useNavigate()
  const logout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("name");
    sessionStorage.removeItem("userId");
    toast.success("Logout successfully");
    setTimeout(() => {
      nav("/");
    }, 1000);
  };
  return (
    <>
      <>
        {/* header section strats */}
        <header className="header_section">
          <div className="container-fluid">
            <nav className="navbar navbar-expand-lg custom_nav-container ">
              <Link className="navbar-brand" to={"/"}>
                <span>Bostorek</span>
              </Link>
              <button
                className="navbar-toggler"
                type="button"
                data-toggle="collapse"
                data-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className=""> </span>
              </button>
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav">
                  <li className="nav-item active">
                    <Link className="nav-link pl-lg-0" to={"/admin"} >
                      Dashboard <span className="sr-only">(current)</span>
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to={"/admin/view-sellers"}>
                      {" "}
                      Sellers
                    </Link>
                  </li>
                  <li class="nav-item dropdown">
                    <Link class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                     Category
                    </Link>
                    <ul class="dropdown-menu">
                      <li><Link class="dropdown-item" to={"/admin/add-category"} >Add</Link></li>
                      <li><Link class="dropdown-item" to={"/admin/manage-category"}>Manage</Link></li>


                    </ul>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to={"/admin/view-books"}>
                      
                      Books
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to={"/admin/view-reviews"}>
                      
                      Reviews
                    </Link>
                  </li>
                   <li className="nav-item">
                    <Link className="nav-link" to={"/admin/view-exchange-request"}>
                      
                      Exchange
                    </Link>
                  </li>
                   <li className="nav-item">
                    <Link className="nav-link" to={"/admin/manage-queries"}>
                      
                      Queries
                    </Link>
                  </li>

                  
                 
                  <li className="nav-item">
                    <Link className="nav-link" onClick={logout}>
                      Logout
                    </Link>
                  </li>
                </ul>

              </div>
            </nav>
          </div>
        </header>
        {/* end header section */}
      </>

    </>
  )
}
