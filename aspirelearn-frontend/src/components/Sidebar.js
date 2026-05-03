import { FaHome, FaBook, FaUser } from "react-icons/fa";
import "../styles/dashboard.css";

function Sidebar({ setPage }) {

    return (
        <div className="sidebar">

            <h2 className="logo">AspireLearn</h2>

            <ul>

                <li onClick={() => setPage("dashboard")}>
                    <FaHome /> <span>Dashboard</span>
                </li>

                <li onClick={() => setPage("courses")}>
                    <FaBook /> <span>Courses</span>
                </li>

                <li onClick={() => setPage("profile")}>
                    <FaUser /> <span>Profile</span>
                </li>

            </ul>

        </div>
    );
}

export default Sidebar;