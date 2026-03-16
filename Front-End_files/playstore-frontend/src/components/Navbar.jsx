import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavBar() {

    const { token, role, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

            <div className="container">

                <Link className="navbar-brand fw-bold" to="/">
                    PlayStore
                </Link>

                <div className="collapse navbar-collapse">

                    {token ? (

                        <ul className="navbar-nav ms-auto align-items-center">

                            <li className="nav-item">
                                <Link className="nav-link" to="/">
                                    Home
                                </Link>
                            </li>

                            {role === "ADMIN" && (
                                <li className="nav-item">
                                    <Link className="nav-link" to="/admin">
                                        Admin Panel
                                    </Link>
                                </li>
                            )}

                            <li className="nav-item">
                                <Link className="nav-link" to="/downloads">
                                    My Downloads
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/notifications">
                                    Notifications
                                </Link>
                            </li>

                            <li className="nav-item ms-3">
                                <button
                                    className="btn btn-outline-light btn-sm"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </li>

                        </ul>

                    ) : (

                        <ul className="navbar-nav ms-auto">

                            <li className="nav-item">
                                <Link className="nav-link" to="/login">
                                    Login
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/register">
                                    Register
                                </Link>
                            </li>

                        </ul>

                    )}

                </div>

            </div>

        </nav>

    );
}

export default NavBar;