import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = (props) => {

const host =
  window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://inotebook-6wdb.vercel.app";

  
  let history = useNavigate();
  const [data, setdata] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`${host}/api/auth/checkData`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ email: data.email, password: data.password }),
    });
    const json = await response.json();
    console.log(json);

    if (json.success) {
      props.setIsAuthenticated(true);
      history("/Home");
      props.showAlert("success", "Successful Login");
    } else {
      props.showAlert("danger", "Invalid Data");
    }
  };

  const onChange = (e) => {
    setdata({ ...data, [e.target.name]: e.target.value });
  };
  return (
    <div>
      <div className="container d-flex justify-content-center align-items-center py-5 my-4">
        <div
          className="card shadow-lg border-0 rounded-4 p-4 p-md-5 w-100"
          style={{ maxWidth: "440px" }}
        >
          {/* Header */}
          <div className="text-center mb-4">
            <h2 className="fw-bold text-dark mb-1">Welcome Back</h2>
            <p className="text-muted small">
              Log in to access your NoteVault notes
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label
                htmlFor="email"
                className="form-label fw-semibold small text-secondary"
              >
                Email Address
              </label>
              <input
                type="email"
                className="form-control form-control-lg fs-6 rounded-3"
                id="email"
                name="email"
                onChange={onChange}
                aria-describedby="emailHelp"
                placeholder="name@example.com"
                required
              />
              <div
                id="emailHelp"
                className="form-text text-muted"
                style={{ fontSize: "0.78rem" }}
              >
                We'll never share your email with anyone else.
              </div>
            </div>

            <div className="mb-4">
              <label
                htmlFor="password"
                className="form-label fw-semibold small text-secondary"
              >
                Password
              </label>
              <input
                type="password"
                className="form-control form-control-lg fs-6 rounded-3"
                id="password"
                name="password"
                onChange={onChange}
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-danger btn-lg w-100 rounded-3 fw-semibold fs-6 py-2 shadow-sm"
            >
              Login
            </button>
          </form>

          {/* Footer Link */}
          <div className="text-center mt-4">
            <small className="text-muted">
              Don't have an account?{" "}
              <a
                href="/signup"
                className="text-danger fw-semibold text-decoration-none"
              >
                Sign Up
              </a>
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
