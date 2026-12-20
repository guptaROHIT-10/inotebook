import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import NoteState from "./context/noteState";
import Alert from "./components/Alert";
import Login from "./components/Login";
import SignUp from "./components/SignUp";

import FlowerBackground from "./components/FlowerBackground";

function App() {
  const [alert, setAlert] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const host =
    window.location.hostname === "localhost"
      ? "http://localhost:3000"
      : "https://inotebook-6wdb.vercel.app";

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        const response = await fetch(`${host}/api/auth/getData`, {
          method: "POST",
          credentials: "include",
        });
        setIsAuthenticated(response.ok);
      } catch (error) {
        console.error("Authentication check failed:", error);
        setIsAuthenticated(false);
      } finally {
        setAuthChecked(true);
      }
    };

    checkAuthentication();
    // eslint-disable-next-line
  }, []);

  const showAlert = (type, Message) => {
    setAlert({
      type: type,
      msg: Message,
    });
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };
  // useEffect(() => {}, []) (runs once on mount)
  // useEffect(() => {}, [value]) (runs when value changes)
  // useEffect(() => {}) (runs every render)

  return (
    <>
      <NoteState>
        <BrowserRouter>
          <div style={{ backgroundColor: "#ffffff", minHeight: "100vh" }}>
            <FlowerBackground />

            <div style={{ position: "relative", zIndex: 1 }}>
              <Navbar
                showAlert={showAlert}
                title="NoteVault"
                navbarMode="dark"
                bgMode="dark"
                isAuthenticated={isAuthenticated}
                authChecked={authChecked}
                setIsAuthenticated={setIsAuthenticated}
              />
              <Alert alert={alert} />
              <div className="container">
                <Routes>
                  <Route
                    exact
                    path="/"
                    element={
                      <Home
                        showAlert={showAlert}
                        isAuthenticated={isAuthenticated}
                        authChecked={authChecked}
                        setIsAuthenticated={setIsAuthenticated}
                      />
                    }
                  />
                  <Route
                    path="/Home"
                    element={
                      <Home
                        showAlert={showAlert}
                        isAuthenticated={isAuthenticated}
                        authChecked={authChecked}
                        setIsAuthenticated={setIsAuthenticated}
                      />
                    }
                  />
                  <Route
                    path="/About"
                    element={
                      <About
                        isAuthenticated={isAuthenticated}
                        authChecked={authChecked}
                        setIsAuthenticated={setIsAuthenticated}
                      />
                    }
                  />
                  <Route
                    path="/login"
                    element={
                      <Login
                        showAlert={showAlert}
                        isAuthenticated={isAuthenticated}
                        authChecked={authChecked}
                        setIsAuthenticated={setIsAuthenticated}
                      />
                    }
                  />
                  <Route
                    path="/signup"
                    element={
                      <SignUp
                        showAlert={showAlert}
                        isAuthenticated={isAuthenticated}
                        authChecked={authChecked}
                        setIsAuthenticated={setIsAuthenticated}
                      />
                    }
                  />
                </Routes>
              </div>
            </div>
          </div>
        </BrowserRouter>
      </NoteState>
    </>
  );
}

export default App;
