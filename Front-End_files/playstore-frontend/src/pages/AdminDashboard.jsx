import { useEffect, useState } from "react";
import { getAllApplications, deleteApplication, toggleVisibility } from "../api/applicationService";
import { Link } from "react-router-dom";
import logo from "../image/logo.jpg";

function AdminDashboard() {

    const [apps, setApps] = useState([]);

    useEffect(() => {
        fetchApps();
    }, []);

    const fetchApps = async () => {
        const data = await getAllApplications();
        setApps(data);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this Application?")) return;

        try {
            await deleteApplication(id);
            fetchApps();
        }
        catch (err) {
            console.error("Delete operation for application failed.", err);
        }
    };

    const handleToggleVisibility = async (app) => {
        try {
            await toggleVisibility(app.id, !app.visible);
            fetchApps();
        }
        catch (err) {
            console.error("Visibility update failed", err);
        }
    };

    return (

        <div className="container mt-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h1 className="fw-bold">Admin Dashboard</h1>

                <Link to="/admin/create">
                    <button className="btn btn-primary">
                        Create Application
                    </button>
                </Link>

            </div>

            <div className="row">

                {apps.map(app => (

                    <div className="col-md-4 mb-4" key={app.id}>

                        <div className="card shadow-sm h-100">

                            <div className="card-body d-flex flex-column">

                                <img
                                    src={logo}
                                    alt="App Logo"
                                    style={{
                                        width: "55px",
                                        height: "55px",
                                        borderRadius: "12px",
                                        objectFit: "cover",
                                        marginRight: "12px"
                                    }}
                                />

                                <h5 className="fw-bold">
                                    {app.name}
                                </h5>

                                <p className="mb-1">
                                    ⭐ {app.rating}
                                </p>

                                <p className="mb-3">
                                    ⬇ {app.downloadCount}
                                </p>

                                <p className="text-muted">
                                    Status: {app.visible ? "Visible" : "Hidden"}
                                </p>

                                <div className="mt-auto d-flex flex-wrap gap-2">

                                    <Link to={`/admin/edit/${app.id}`}>
                                        <button className="btn btn-warning btn-sm">
                                            Edit
                                        </button>
                                    </Link>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(app.id)}
                                    >
                                        Delete
                                    </button>

                                    <button
                                        className="btn btn-secondary btn-sm"
                                        onClick={() => handleToggleVisibility(app)}
                                    >
                                        {app.visible ? "Hide" : "Show"}
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );
}

export default AdminDashboard;