import React, { useState } from "react";
import { registerUser } from "../services/api";
import "../styles/auth.css";

function Register({ setStep }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {

        //  Validation
        if (!name.trim() || !email.trim()) {
            alert("All fields are required");
            return;
        }

        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();

        try {
            setLoading(true);

            //  FIX: correct API call
            await registerUser(cleanName, cleanEmail);

            alert("Registered successfully");

            //  go to login
            setStep("login");

        } catch (err) {
            console.error("Register error:", err);

            if (err.response && err.response.data) {
                alert(err.response.data);
            } else {
                alert("User already exists");
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">

                <h2>Register</h2>

                <input
                    type="text"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button
                    onClick={handleRegister}
                    disabled={loading}
                >
                    {loading ? "Registering..." : "Register"}
                </button>

                <p onClick={() => setStep("login")}>
                    Already have account? Login
                </p>

            </div>
        </div>
    );
}

export default Register;