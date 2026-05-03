import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import CourseCard from "../components/CourseCard";
import VideoPlayer from "../components/VideoPlayer";
import "../styles/dashboard.css";

function Courses({ user, onLogout, setPage, setToast }) {

    const [courses, setCourses] = useState([]);
    const [enrolledIds, setEnrolledIds] = useState([]);
    const [selectedVideo, setSelectedVideo] = useState(null);

    // LOAD COURSES
    useEffect(() => {
        const dummyCourses = [
            {
                id: 1,
                title: "Java Full Course",
                price: 499,
                video: "https://www.youtube.com/watch?v=eIrMbAQSU34"
            },
            {
                id: 2,
                title: "Spring Boot Mastery",
                price: 699,
                video: "https://www.youtube.com/watch?v=vtPkZShrvXQ"
            },
            {
                id: 3,
                title: "DSA in Java",
                price: 599,
                video: "https://www.youtube.com/watch?v=RBSGKlAvoiM"
            }
        ];

        setCourses(dummyCourses);

        // Load enrolled courses
        try {
            const saved = JSON.parse(localStorage.getItem("enrollments")) || [];
            setEnrolledIds(saved.map(c => c.id));
        } catch (err) {
            console.error("Error loading enrollments", err);

            setToast?.({
                message: "Failed to load enrollments ❌",
                type: "error"
            });
        }

    }, []);

    return (
        <div className="container">

            {/* SIDEBAR */}
            <Sidebar setPage={setPage} />

            <div className="main">

                {/* NAVBAR */}
                <Navbar user={user} onLogout={onLogout} />

                <h2>All Courses 📚</h2>

                <div className="grid">
                    {courses.map(course => (
                        <CourseCard
                            key={course.id}
                            course={course}
                            isEnrolled={enrolledIds.includes(course.id)}
                            onStart={(c) => setSelectedVideo(c.video)}
                            setToast={setToast}   // IMPORTANT
                        />
                    ))}
                </div>

                {/* 🎥 VIDEO PLAYER */}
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

export default Courses;