import React, { useState, useEffect } from "react";
import { enrollCourse } from "../services/api";

function CourseCard({ course, isEnrolled, onStart, setToast }) {

    const [enrolled, setEnrolled] = useState(isEnrolled);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setEnrolled(isEnrolled);
    }, [isEnrolled]);

    const handleEnroll = async () => {

        if (!course?.id) {
            setToast?.({ message: "Course ID missing ❌", type: "error" });
            return;
        }

        if (enrolled) return;

        try {
            setLoading(true);

            // Try backend
            try {
                await enrollCourse(course.id);
            } catch (err) {
                console.warn("Backend not available → using localStorage");
            }

            // Save locally
            const prev =
                JSON.parse(localStorage.getItem("enrollments")) || [];

            const exists = prev.find(c => c.id === course.id);

            if (!exists) {
                const updated = [...prev, course];
                localStorage.setItem("enrollments", JSON.stringify(updated));
            }

            setEnrolled(true);

            // SUCCESS TOAST
            setToast?.({
                message: `${course.title} enrolled successfully 🎉`,
                type: "success"
            });

        } catch (err) {
            console.error("Enroll Error:", err);

            setToast?.({
                message: "Enrollment failed ❌",
                type: "error"
            });

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card">

            <img
                src="https://via.placeholder.com/300x150"
                alt="course"
                className="card-img"
            />

            <div className="card-content">

                <h3 className="card-title">{course.title}</h3>
                <p className="card-desc">
                    {course.description || "Best course for learning 🚀"}
                </p>

                <div className="card-footer">

                    <span className="price">₹{course.price}</span>

                    {enrolled ? (
                        <button
                            className="start-btn"
                            onClick={() => onStart && onStart(course)}
                        >
                            Start Now ▶
                        </button>
                    ) : (
                        <button
                            className="enroll-btn"
                            onClick={handleEnroll}
                            disabled={loading}
                        >
                            {loading ? "Processing..." : "Enroll 💳"}
                        </button>
                    )}

                </div>
            </div>

        </div>
    );
}

export default CourseCard;