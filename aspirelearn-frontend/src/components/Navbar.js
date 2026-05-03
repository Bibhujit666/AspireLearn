import "../styles/navbar.css";

function Navbar({ user, onLogout }) {

    // safety (agar logout prop na aaye)
    const handleLogoutClick = () => {
        if (onLogout) {
            onLogout();
        } else {
            console.warn("Logout function not provided");
        }
    };

    return (
        <div className="navbar">

            {/* 🔍 SEARCH */}
            <input
                className="search"
                type="text"
                placeholder="Search courses..."
            />

            {/* 👤 RIGHT SIDE */}
            <div className="nav-right">

                {/* USER NAME */}
                <span className="user-name">
                    👤 {user?.name || "User"}
                </span>

                {/* LOGOUT BUTTON */}
                <button
                    className="logout-btn"
                    onClick={handleLogoutClick}
                >
                    Logout
                </button>

            </div>
        </div>
    );
}

export default Navbar;