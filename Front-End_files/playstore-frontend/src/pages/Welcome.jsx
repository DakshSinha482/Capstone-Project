import { Link } from "react-router-dom";
import logo from "../image/logo.jpg";

function Welcome() {

    return (

        <div className="container-fluid bg-light" style={{ minHeight: "90vh" }}>

            <div
                className="d-flex flex-column justify-content-center align-items-center text-center"
                style={{ minHeight: "80vh" }}
            >

                {/* LOGO */}
                <img
                    src={logo}
                    alt="PlayStore Logo"
                    style={{
                        width: "120px",
                        marginBottom: "25px",
                        borderRadius: "20px"
                    }}
                />

                {/* TITLE */}
                <h1 className="fw-bold mb-3" style={{ fontSize: "3.2rem" }}>
                    Welcome to PlayStore
                </h1>

                {/* SUBTITLE */}
                <p
                    className="text-muted mb-4"
                    style={{
                        fontSize: "1.4rem",
                        maxWidth: "650px"
                    }}
                >
                    Discover apps, read reviews and find your next favourite apps
                </p>

                {/* BUTTONS */}
                <div className="d-flex gap-3">

                    <Link to="/login">
                        <button className="btn btn-primary btn-lg px-4">
                            Login
                        </button>
                    </Link>

                    <Link to="/register">
                        <button className="btn btn-outline-primary btn-lg px-4">
                            Register
                        </button>
                    </Link>

                </div>

            </div>

        </div>

    );
}

export default Welcome;