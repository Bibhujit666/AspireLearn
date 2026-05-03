import React, { useState } from "react";
import { sendOtp } from "../services/api";
import "../styles/auth.css";

function Login({ setEmail, setStep }) {

    const [email, setInputEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSendOtp = async () => {

        // 🔒 Validation
        if (!email || !email.trim()) {
            alert("Please enter your email");
            return;
        }

        const cleanEmail = email.trim().toLowerCase();

        // 🔒 Basic email format check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(cleanEmail)) {
            alert("Enter valid email address");
            return;
        }

        try {
            setLoading(true);

            // API call
            await sendOtp(cleanEmail);

            // Save email for OTP screen
            setEmail(cleanEmail);

            // Move to OTP page
            setStep("otp");

            alert("OTP sent 📩");

        } catch (err) {
            console.error("Send OTP error:", err);

            // Show backend message if available
            if (err.response?.data) {
                alert(err.response.data);
            } else {
                alert("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">

                <h2>Login</h2>

                <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setInputEmail(e.target.value)}
                />

                <button
                    onClick={handleSendOtp}
                    disabled={loading}
                >
                    {loading ? "Sending..." : "Send OTP"}
                </button>

                <p onClick={() => setStep("register")}>
                    New user? Register
                </p>

            </div>
        </div>
    );
}

export default Login;