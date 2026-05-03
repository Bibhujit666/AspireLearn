import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import CourseCard from "../components/CourseCard";
import VideoPlayer from "../components/VideoPlayer";
import "../styles/dashboard.css";

function Dashboard({ user, onLogout, setPage, setToast }) {

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    // VIDEO STATE
    const [selectedVideo, setSelectedVideo] = useState(null);

    // PROTECT ROUTE
    useEffect(() => {
        if (!user) {
            console.warn("User not found → should redirect");
        }
    }, [user]);

    //LOAD ENROLLED COURSES
    useEffect(() => {
        try {
            setLoading(true);

            const enrolledCourses =
                JSON.parse(localStorage.getItem("enrollments")) || [];

            setCourses(enrolledCourses);

        } catch (err) {
            console.error("Error loading courses:", err);

            setToast?.({
                message: "Failed to load courses ❌",
                type: "error"
            });

        } finally {
            setLoading(false);
        }
    }, []);

    return (
        <div className="container">

            {/*SIDEBAR */}
            <Sidebar setPage={setPage} />

            <div className="main">

                {/*NAVBAR */}
                <Navbar user={user} onLogout={onLogout} />

                <h2>
                    Welcome {user?.name || "User"} 👋
                </h2>

                <h3>Your Courses</h3>

                {/*STATS */}
                <div style={{ marginBottom: "15px" }}>
                    <b>Total Enrolled:</b> {courses.length}
                </div>

                {/*COURSES */}
                {loading ? (
                    <p>Loading courses...</p>
                ) : (
                    <div className="grid">
                        {courses.length > 0 ? (
                            courses.map(course => (
                                <CourseCard
                                    key={course.id}
                                    course={course}
                                    isEnrolled={true}
                                    onStart={(c) => setSelectedVideo(c.video)}
                                    setToast={setToast}   // 🔥 IMPORTANT FIX
                                />
                            ))
                        ) : (
                            <p>No enrolled courses yet 🚀</p>
                        )}
                    </div>
                )}

                {/*VIDEO PLAYER */}
                {selectedVideo && (
                    <VideoPlayer
                        videoUrl={selectedVideo}
                        onClose={() => setSelectedVideo(null)}
                    />
                )}

            </div>
        </div>
    );
}

export default Dashboard;