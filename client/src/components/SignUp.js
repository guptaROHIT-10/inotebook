import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignUp = (props) => {
  let history = useNavigate();
  const [data, setdata] = useState({ name: "", email: "", password: "" });

  // const host = "http://localhost:3000";
  const host = "https://inotebook-6wdb.vercel.app";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`${host}/api/auth/storeData`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        password: data.password,
      }),
    });
    const json = await response.json();
    console.log(json);

    // Save the auth token and redirect
    if (json.authToken) {
      // or json.authtoken or json.token (based on backend)
      localStorage.setItem("token", json.authToken);
      history("/Home");
      props.showAlert("success", "Successful Signup");
    } else {
      props.showAlert("danger", "Invalid Data");
    }
  };

  const onChange = (e) => {
    setdata({ ...data, [e.target.name]: e.target.value });
  };
  return (
    <div>
      <div className="container d-flex justify-content-center align-items-center min-vh-100 py-5">
        <div
          className="card shadow-lg border-0 rounded-4 p-4 p-md-5 w-100"
          style={{ maxWidth: "440px" }}
        >
          {/* Header */}
          <div className="text-center mb-4">
            <h2 className="fw-bold text-dark mb-1">Create an Account</h2>
            <p className="text-muted small">
              Join NoteVault to store and organize your notes
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label
                htmlFor="name"
                className="form-label fw-semibold small text-secondary"
              >
                Full Name
              </label>
              <input
                type="text"
                className="form-control form-control-lg fs-6 rounded-3"
                id="name"
                name="name"
                onChange={onChange}
                placeholder="Enter your name"
                required
              />
            </div>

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
                minLength={5}
                onChange={onChange}
                placeholder="Create a strong password"
                required
              />
              <div
                className="form-text text-muted"
                style={{ fontSize: "0.78rem" }}
              >
                Must be at least 5 characters long.
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-danger btn-lg w-100 rounded-3 fw-semibold fs-6 py-2 shadow-sm"
            >
              Sign Up
            </button>
          </form>

          {/* Footer Link */}
          <div className="text-center mt-4">
            <small className="text-muted">
              Already have an account?{" "}
              <a
                href="/login"
                className="text-danger fw-semibold text-decoration-none"
              >
                Login
              </a>
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
