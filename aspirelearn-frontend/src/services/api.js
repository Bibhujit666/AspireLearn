import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8080/api",
});


/* AUTH APIs */

// Register user (JSON body)
export const registerUser = (name, email) => {
    return API.post("/auth/register", {
        name: name.trim(),
        email: email.trim().toLowerCase(),
    });
};


// Send OTP
export const sendOtp = (email) => {
    return API.post("/auth/send-otp", {
        email: email.trim().toLowerCase(),
    });
};


//  Verify OTP
export const verifyOtp = (email, otp) => {
    return API.post("/auth/verify-otp", {
        email: email.trim().toLowerCase(),
        otp: otp.trim(),
    });
};


/*  COURSE APIs */

//  Get all courses
export const getCourses = () => API.get("/courses");


//  Get user enrollments
export const getUserEnrollments = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("Please login first");
        return Promise.reject("User not logged in");
    }

    return API.get(`/enrollments/${user.id}`);
};


//  Enroll in course
export const enrollCourse = (courseId) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("Please login first");
        return Promise.reject("User not logged in");
    }

    return API.post(`/enrollments/${courseId}`, {
        userId: user.id,
    });
};

export default API;