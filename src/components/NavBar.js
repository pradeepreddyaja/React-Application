import React from "react";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import Home from "./HomePage";
import Services from "./ServicesPage";
import AboutUs from "./AboutUs";
import ContactUs from "./ContactUs";
import Register from "./Register";
import Login from "./Login";
import ForgotPassword from "./ForgotPassword";
import ResetPassword from "./ResetPassword";

const NavBar = () => {
  return (
    <div>
      <BrowserRouter>
        {/* Navbar */}
        <nav
          className="navbar navbar-expand-lg shadow-lg sticky-top"
          style={{
            background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
            backdropFilter: "blur(10px)",
          }}
        >
          <div className="container-fluid">
            {/* Brand */}
            <NavLink
              className="navbar-brand fw-bold fs-3 text-light"
              to="/home"
              style={{ letterSpacing: "2px" }}
            >
              🚀 ExploreReact
            </NavLink>

            {/* Toggle for mobile */}
            <button
              className="navbar-toggler bg-light"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* Nav Links */}
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                {[
                  { path: "/home", label: "Home" },
                  { path: "/services", label: "Services" },
                  { path: "/aboutUs", label: "About Us" },
                  { path: "/contactUs", label: "Contact Us" },
                ].map((link) => (
                  <li className="nav-item" key={link.path}>
                    <NavLink
                      className="nav-link px-3 text-light"
                      to={link.path}
                      style={({ isActive }) => ({
                        fontWeight: isActive ? "bold" : "normal",
                        borderBottom: isActive
                          ? "2px solid #ffcc00"
                          : "2px solid transparent",
                        transition: "all 0.3s ease-in-out",
                      })}
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>

              {/* Auth Buttons */}
              <div className="d-flex ms-3">
                <NavLink to="/login">
                  <button className="btn btn-outline-warning rounded-pill px-4 me-2">
                    Login
                  </button>
                </NavLink>
                <NavLink to="/register">
                  <button className="btn btn-warning rounded-pill px-4">
                    Register
                  </button>
                </NavLink>
              </div>
            </div>
          </div>
        </nav>

        {/* Page Routes */}
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/aboutUs" element={<AboutUs />} />
          <Route path="/contactUs" element={<ContactUs />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-Password" element={<ForgotPassword />} />
          <Route path="/reset-Password/:token" element={<ResetPassword />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default NavBar;
