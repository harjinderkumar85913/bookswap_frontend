import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';

export default function Header() {
  const nav = useNavigate();

  const [token, setToken] = useState(sessionStorage.getItem("token"));
  useEffect(() => {
    const interval = setInterval(() => {
      setToken(sessionStorage.getItem("token")); // Update token whenever it changes
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  console.log("Token in Header:", token);

  const logout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("name");
    sessionStorage.removeItem("userId");
    sessionStorage.removeItem("purchaserId");
    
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
                    <Link className="nav-link pl-lg-0" to={"/"} >
                      Home <span className="sr-only">(current)</span>
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to={"/about"}>
                      {" "}
                      About
                    </Link>
                  </li>
                  
                  <li className="nav-item">
                    <Link className="nav-link" to={"/categories"}>
                      
                      Categories
                    </Link>
                  </li>
                 
                  {
                    token ? (
                      <>
                        <li>
                          <Link className="nav-link text-light" to={"/view-cart"}>
                            Cart
                          </Link>


                        </li>
                        <li>
                          <Link className="nav-link text-light" to={"/view-reviews"}>
                           Reviews
                          </Link>


                        </li>
                        <li>
                          <Link className="nav-link text-light" to={"/view-orders"}>
                            Orders
                          </Link>
                        </li>
                        <li>
                          <Link className="nav-link text-light" to={"/mywishlist"}>
                         Wishlist
                          </Link>


                        </li>
                         <li>
                          <Link className="nav-link text-light" to={"/view-exchange"}>
                            Exchanges
                          </Link>
                        </li>
                       
                      </>
                    ) :
                      (
                        <>
                          
                         
                        </>
                      )
                  }
                 
                   <li className="nav-item">
                    <Link className="nav-link" to={"/contact"}>
                      Contact Us
                    </Link>
                  </li>
                  {
                    token?(
                      <>
                       <li>
                          <Link className="nav-link text-light" onClick={logout}>
                            Logout
                          </Link>
                        </li>
                      </>
                    ):(
                      <>
                      <li class="nav-item dropdown">
                            <Link class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                              Register
                            </Link>
                            <ul class="dropdown-menu">
                              <li><Link class="dropdown-item" to={"seller-register"} >Seller</Link></li>
                              <li><Link class="dropdown-item" to={"/register"}>User</Link></li>


                            </ul>
                          </li>
                       <li className="nav-item">
                            <Link className="nav-link" to={"/login"}>
                              Login
                            </Link>
                          </li>
                      </>
                    )
                  }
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
