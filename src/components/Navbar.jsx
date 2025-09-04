import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";
import { useSelector } from "react-redux"; // ✅ import redux state
import { AuthContext } from "../context/AuthContext";
import { links } from "../utils/links";
import logo from "../assets/Logo.png";

const navbarStyle = { paddingLeft: "9%" };
const logoStyle = { height: "48px", width: "177px" };
const collapseStyle = { paddingLeft: "280px", fontWeight: 600 };
const buttonDivStyle = { marginRight: "95px" };
const signUpBtnStyle = { height: "50px", borderRadius: "4px" };

const Navbar = () => {
  const { user } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.items); // ✅ access cart state

  return (
    <nav className="navbar navbar-expand-lg navbar-expand-md mt-3" style={navbarStyle}>
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <img src={logo} style={logoStyle} alt="Logo" />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent" style={collapseStyle}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" to={links.home}>Home</Link>
            </li>
            <li className="nav-item">
              <ScrollLink to="services" smooth={true} duration={100} className="nav-link">
                Service
              </ScrollLink>
            </li>
            <li className="nav-item position-relative">
              <Link className="nav-link" to={links.cart}>
                Cart
              </Link>
              {cartItems.length > 0 && (
                <span className="cart-dot"></span> 
              )}
            </li>
            <li className="nav-item">
              <Link className="nav-link" to={links.gallery}>Gallery</Link>
            </li>
          </ul>

          <div style={buttonDivStyle}>
            {user ? (
              <span style={{ fontWeight: "600" }}>{user.email}</span>
            ) : (
              <button className="home-btn" style={signUpBtnStyle}>
                <Link className="nav-link" to={links.login}>Sign Up</Link>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
