import { useState } from "react";
import { loginUser } from "../api/authService";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {

    const [form, setForm] = useState({
        username: "",
        password: ""
    });

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await loginUser(form);
            login(res.token);
            alert("Login Successful");
            navigate("/");
        } catch (err) {
            alert("Login Failed, please check your username and password");
        }
    };

    return (

        <div className="container d-flex justify-content-center align-items-center" style={{ height: "80vh" }}>

            <div className="card shadow p-4" style={{ width: "400px" }}>

                <h3 className="text-center mb-4">Login</h3>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Username"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                    >
                        Log In
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;