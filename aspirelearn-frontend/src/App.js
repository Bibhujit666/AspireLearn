import React, { useState, useEffect } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import OtpVerify from "./pages/OtpVerify";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Profile from "./pages/Profile";
import Toast from "./components/Toast";

function App() {

  const [step, setStep] = useState("login");
  const [page, setPage] = useState("dashboard");
  const [email, setEmail] = useState("");
  const [user, setUser] = useState(null);

  //  GLOBAL TOAST
  const [toast, setToast] = useState({ message: "", type: "" });

  //  AUTO HIDE TOAST
  useEffect(() => {
    if (!toast.message) return;

    const timer = setTimeout(() => {
      setToast({ message: "", type: "" });
    }, 2000);

    return () => clearTimeout(timer);
  }, [toast]);

  // AUTO LOGIN (SAFE)
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("user");

      if (!savedUser) {
        setStep("login");
        return;
      }

      const parsedUser = JSON.parse(savedUser);

      if (parsedUser && parsedUser.email) {
        setUser(parsedUser);
        setStep("dashboard");
        setPage("dashboard"); // ensure default page
      } else {
        localStorage.removeItem("user");
        setStep("login");
      }

    } catch (err) {
      console.error("Invalid localStorage user:", err);
      localStorage.removeItem("user");
      setStep("login");
    }
  }, []);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");

    setUser(null);
    setEmail("");
    setPage("dashboard");
    setStep("login");

    setToast({
      message: "Logged out successfully 👋",
      type: "success"
    });
  };

  return (
      <div>

        {/* GLOBAL TOAST */}
        <Toast message={toast.message} type={toast.type} />

        {/* AUTH FLOW */}
        {step === "login" && (
            <Login
                setEmail={setEmail}
                setStep={setStep}
                setToast={setToast}
            />
        )}

        {step === "register" && (
            <Register
                setStep={setStep}
                setToast={setToast}
            />
        )}

        {step === "otp" && (
            <OtpVerify
                email={email}
                setUser={setUser}
                setStep={setStep}
                setToast={setToast}
            />
        )}

        {/* MAIN APP */}
        {step === "dashboard" && user && (
            <>
              {page === "dashboard" && (
                  <Dashboard
                      user={user}
                      onLogout={handleLogout}
                      setPage={setPage}
                      setToast={setToast}
                  />
              )}

              {page === "courses" && (
                  <Courses
                      user={user}
                      onLogout={handleLogout}
                      setPage={setPage}
                      setToast={setToast}
                  />
              )}

              {page === "profile" && (
                  <Profile
                      user={user}
                      onLogout={handleLogout}
                      setPage={setPage}
                      setToast={setToast}
                  />
              )}
            </>
        )}

      </div>
  );
}

export default App;