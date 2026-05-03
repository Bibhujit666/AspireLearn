import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

function Profile({ user, onLogout, setPage }) {

    const [enrollments, setEnrollments] = useState([]);

    // LOAD ENROLLED COURSES
    useEffect(() => {
        try {
            const data = JSON.parse(localStorage.getItem("enrollments")) || [];
            setEnrollments(data);
        } catch (err) {
            console.error("Error loading enrollments:", err);
        }
    }, []);

    return (
        <div className="container">

            {/* SIDEBAR */}
            <Sidebar setPage={setPage} />

            <div className="main">

                {/* NAVBAR */}
                <Navbar user={user} onLogout={onLogout} />

                <h2>Profile 👤</h2>

                {/*  USER INFO */}
                <div style={{ marginBottom: "20px" }}>
                    <p><b>Name:</b> {user?.name || "N/A"}</p>
                    <p><b>Email:</b> {user?.email || "N/A"}</p>
                </div>

                {/*  LEARNING SECTION */}
                <h3>Your Learning 📚</h3>

                {enrollments.length > 0 ? (
                    enrollments.map(course => (
                        <div key={course.id} style={{ marginBottom: "15px" }}>

                            <p><b>{course.title}</b></p>

                            {/* Fake Progress */}
                            <progress
                                value={Math.floor(Math.random() * 100)}
                                max="100"
                                style={{ width: "100%" }}
                            />

                        </div>
                    ))
                ) : (
                    <p>No courses enrolled yet 🚀</p>
                )}

                {/* DEVELOPER SECTION */}
                <h3 style={{ marginTop: "30px" }}>👨‍💻 Developer</h3>

                <div
                    style={{
                        marginTop: "10px",
                        padding: "15px",
                        background: "#f5f5f5",
                        borderRadius: "10px"
                    }}
                >
                    <p><b>Name:</b> Bibhujit Panigrahi</p>
                    <p>Email: bibhujitpanigrahi5@gmail.com</p>

                    <p>
                        LinkedIn:{" "}
                        <a
                            href="https://linkedin.com/in/bibhujit-panigrahi-5b2567286"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Visit Profile
                        </a>
                    </p>

                    <p>© 2026 AspireLearn. All rights reserved.</p>
                </div>

            </div>
        </div>
    );
}

export default Profile;