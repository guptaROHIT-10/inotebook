import React from "react";

import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = (props) => {
  let history = useNavigate();

  const handleClick = () => {
    localStorage.removeItem("token");
    history("/Login");
    props.showAlert("success", "Successful Logout");
  };
  let location = useLocation();
  React.useEffect(() => {
    console.log(location.pathname);
  }, [location]);

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow-sm sticky-top px-3 py-2"
      style={{
        backgroundColor: "#111827",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold fs-4 tracking-tight" to="/">
          Note<span className="text-danger">Vault</span>
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3 gap-lg-2">
            <li className="nav-item">
              <Link
                className={`nav-link px-2 ${
                  location.pathname === "/Home"
                    ? "active fw-semibold text-white"
                    : "text-white-50"
                }`}
                aria-current="page"
                to="/Home"
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link px-2 ${
                  location.pathname === "/About"
                    ? "active fw-semibold text-white"
                    : "text-white-50"
                }`}
                to="/About"
              >
                About
              </Link>
            </li>
          </ul>

          {!localStorage.getItem("token") ? (
            <div className="d-flex align-items-center gap-2 mt-2 mt-lg-0">
              <Link
                to="/Login"
                className="btn btn-outline-light btn-sm px-3 py-2 rounded-3 fw-semibold"
              >
                Login
              </Link>
              <Link
                to="/SignUp"
                className="btn btn-danger btn-sm px-3 py-2 rounded-3 fw-semibold shadow-sm"
              >
                Sign Up
              </Link>
            </div>
          ) : (
            <button
              className="btn btn-outline-danger btn-sm px-3 py-2 rounded-3 fw-semibold mt-2 mt-lg-0"
              onClick={handleClick}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
