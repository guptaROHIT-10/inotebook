import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        
        {/* Hero / Intro Section */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "720px" }}>
          <span className="badge bg-danger bg-opacity-10 text-danger fw-semibold px-3 py-2 rounded-pill mb-3">
            About NoteVault
          </span>
          <h1 className="display-5 fw-bold text-dark mb-3">
            A simpler, safer space for everything you{" "}
            <span className="text-danger">want to remember.</span>
          </h1>
          <p className="lead text-muted fs-6">
            NoteVault is a lightweight cloud notes workspace built to eliminate
            clutter. Whether it's daily tasks, project ideas, or study notes,
            everything stays neatly tagged, editable in seconds, and locked to
            your personal account.
          </p>
        </div>

        {/* Visual Highlights Grid */}
        <div className="row g-4 mb-5">
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-4 bg-white">
              <div
                className="d-inline-flex align-items-center justify-content-center bg-danger bg-opacity-10 text-danger rounded-3 mb-3"
                style={{ width: "44px", height: "44px" }}
              >
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2m3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2" />
                </svg>
              </div>
              <h6 className="fw-bold text-dark mb-2">Encrypted Security</h6>
              <p className="text-muted small mb-0">
                Passwords are hashed and sessions are token-authenticated so
                your notes stay strictly private.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-4 bg-white">
              <div
                className="d-inline-flex align-items-center justify-content-center bg-danger bg-opacity-10 text-danger rounded-3 mb-3"
                style={{ width: "44px", height: "44px" }}
              >
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13.5a.5.5 0 0 1-.777.416L8 13.101l-5.223 2.815A.5.5 0 0 1 2 15.5zm2-1a1 1 0 0 0-1 1v12.566l4.723-2.482a.5.5 0 0 1 .554 0L13 14.566V2a1 1 0 0 0-1-1z" />
                </svg>
              </div>
              <h6 className="fw-bold text-dark mb-2">Smart Tagging</h6>
              <p className="text-muted small mb-0">
                Group notes with custom tags like Work, Study, or Personal to
                spot what you need at a glance.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-4 bg-white">
              <div
                className="d-inline-flex align-items-center justify-content-center bg-danger bg-opacity-10 text-danger rounded-3 mb-3"
                style={{ width: "44px", height: "44px" }}
              >
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M11.251.068a.5.5 0 0 1 .227.58L9.677 6.5H13a.5.5 0 0 1 .364.843l-8 8.5a.5.5 0 0 1-.842-.49L6.323 9.5H3a.5.5 0 0 1-.364-.843l8-8.5a.5.5 0 0 1 .615-.09z" />
                </svg>
              </div>
              <h6 className="fw-bold text-dark mb-2">Instant Updates</h6>
              <p className="text-muted small mb-0">
                Create, edit, and delete notes smoothly in real time without
                waiting for full page reloads.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-4 bg-white">
              <div
                className="d-inline-flex align-items-center justify-content-center bg-danger bg-opacity-10 text-danger rounded-3 mb-3"
                style={{ width: "44px", height: "44px" }}
              >
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M4.406 3.342A5.53 5.53 0 0 1 8 2c2.69 0 4.923 2 5.166 4.579C14.758 6.804 16 8.137 16 9.773 16 11.569 14.502 13 12.687 13H3.781C1.708 13 0 11.366 0 9.318c0-1.763 1.266-3.223 2.942-3.593.143-.863.698-1.723 1.464-2.383" />
                </svg>
              </div>
              <h6 className="fw-bold text-dark mb-2">Cloud Synced</h6>
              <p className="text-muted small mb-0">
                Your vault lives securely in the cloud, ready whenever you sign
                in from any browser.
              </p>
            </div>
          </div>
        </div>

        {/* How It Works - 3 Step Visual Flow */}
        <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white mb-5">
          <div className="text-center mb-4">
            <h4 className="fw-bold text-dark mb-1">How NoteVault Works</h4>
            <p className="text-muted small mb-0">
              Three quick steps to an organized workspace
            </p>
          </div>

          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div
                className="d-inline-flex align-items-center justify-content-center bg-danger text-white fw-bold rounded-circle mb-3 shadow-sm"
                style={{ width: "40px", height: "40px" }}
              >
                1
              </div>
              <h6 className="fw-bold text-dark">Create Your Account</h6>
              <p className="text-muted small mb-0 px-lg-3">
                Sign up in seconds with your email to unlock your personal,
                private vault.
              </p>
            </div>

            <div className="col-md-4">
              <div
                className="d-inline-flex align-items-center justify-content-center bg-danger text-white fw-bold rounded-circle mb-3 shadow-sm"
                style={{ width: "40px", height: "40px" }}
              >
                2
              </div>
              <h6 className="fw-bold text-dark">Write &amp; Tag Notes</h6>
              <p className="text-muted small mb-0 px-lg-3">
                Add a title, description, and custom tag to capture thoughts
                before they slip away.
              </p>
            </div>

            <div className="col-md-4">
              <div
                className="d-inline-flex align-items-center justify-content-center bg-danger text-white fw-bold rounded-circle mb-3 shadow-sm"
                style={{ width: "40px", height: "40px" }}
              >
                3
              </div>
              <h6 className="fw-bold text-dark">Edit Anytime</h6>
              <p className="text-muted small mb-0 px-lg-3">
                Update details or clear out old notes anytime from your clean
                card dashboard.
              </p>
            </div>
          </div>
        </div>

        {/* Dark CTA Banner matching Navbar */}
        <div
          className="rounded-4 p-4 p-md-5 text-center text-white shadow-sm"
          style={{ backgroundColor: "#111827" }}
        >
          <h3 className="fw-bold mb-2">
            Ready to organize your thoughts in{" "}
            <span className="text-danger">NoteVault</span>?
          </h3>
          <p className="text-white-50 small mb-4">
            Fast, distraction-free cloud note-taking built for everyday clarity.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            {isLoggedIn ? (
              <Link
                to="/Home"
                className="btn btn-danger px-4 py-2 rounded-3 fw-semibold shadow-sm"
              >
                Go to My Notes
              </Link>
            ) : (
              <>
                <Link
                  to="/SignUp"
                  className="btn btn-danger px-4 py-2 rounded-3 fw-semibold shadow-sm"
                >
                  Create Free Account
                </Link>
                <Link
                  to="/Login"
                  className="btn btn-outline-light px-4 py-2 rounded-3 fw-semibold"
                >
                  Login
                </Link>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;