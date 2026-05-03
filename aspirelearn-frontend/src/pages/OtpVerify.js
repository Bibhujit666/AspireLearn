import React, { useState, useRef } from "react";
import { verifyOtp } from "../services/api";
import "../styles/auth.css";

function OtpVerify({ email, setUser, setStep, setToast }) {

    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);

    const calledRef = useRef(false); //prevent double call

    const handleVerify = async () => {

        // stop multiple clicks
        if (calledRef.current) return;
        calledRef.current = true;

        // validation
        if (!otp || otp.length !== 6) {
            setToast?.({
                message: "Enter valid 6-digit OTP ❌",
                type: "error"
            });
            calledRef.current = false;
            return;
        }

        try {
            setLoading(true);

            console.log("VERIFY API CALL");

            const res = await verifyOtp(email, otp.trim());

            // save user
            localStorage.setItem("user", JSON.stringify(res.data));
            setUser(res.data);

            // success toast
            setToast?.({
                message: "Login successful 🎉",
                type: "success"
            });

            setStep("dashboard");

        } catch (err) {
            console.error("OTP ERROR:", err);

            const msg = err.response?.data || "Invalid OTP ❌";

            // error toast
            setToast?.({
                message: msg,
                type: "error"
            });

        } finally {
            setLoading(false);
            calledRef.current = false; // reset
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">

                <h2>OTP Verification</h2>

                <p className="auth-subtext">
                    Sent to <b>{email}</b>
                </p>

                {/* OTP INPUT */}
                <input
                    className="otp-input"
                    type="text"
                    placeholder="------"
                    value={otp}
                    onChange={(e) =>
                        setOtp(e.target.value.replace(/\D/g, ""))
                    }
                    maxLength={6}
                />

                {/* 🔘 BUTTON */}
                <button onClick={handleVerify} disabled={loading}>
                    {loading ? "Verifying..." : "Verify OTP"}
                </button>

                {/* 🔙 BACK */}
                <p onClick={() => setStep("login")}>
                    Back to Login
                </p>

            </div>
        </div>
    );
}

export default OtpVerify;