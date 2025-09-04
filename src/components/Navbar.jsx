import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";
import { useSelector } from "react-redux";
import { AuthContext } from "../context/AuthContext";
import { links } from "../utils/links";
import logo from "../assets/Logo.png";

const Navbar = () => {
  const { user } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-transparent shadow-sm sticky-top">
      <div className="container-fluid px-4">
        <Link className="navbar-brand" to={links.home}>
          <img src={logo} alt="Logo" style={{ height: "48px", width: "177px" }} />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="navbarContent">
          <ul className="navbar-nav mb-2 mb-lg-0 fw-semibold">
            <li className="nav-item">
              <Link className="nav-link active" to={links.home}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <ScrollLink to="services" smooth duration={100} className="nav-link">
                Service
              </ScrollLink>
            </li>
            <li className="nav-item position-relative">
              <Link className="nav-link" to={links.cart}>
                Cart
              </Link>
              {cartItems.length > 0 && <span className="cart-dot"></span>}
            </li>
            <li className="nav-item">
              <Link className="nav-link" to={links.gallery}>
                Gallery
              </Link>
            </li>
          </ul>
        </div>

        <div className="d-flex align-items-center ms-auto">
          {user ? (
            <span className="fw-semibold me-3">{user.email}</span>
          ) : (
            <Link to={links.login} className="btn btn-dark px-4 py-2">
              Sign Up
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
