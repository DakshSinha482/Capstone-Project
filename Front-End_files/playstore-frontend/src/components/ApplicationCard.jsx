import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { getUserDownloads, downloadApp } from "../api/downloadService";
import logo from "../image/logo.jpg";

function ApplicationCard({ app, onDownloadSuccess }) {

    const { role } = useAuth();
    const [downloadStatus, setDownloadStatus] = useState(null);

    useEffect(() => {
        checkDownload();
    }, [app]);

    const checkDownload = async () => {
        try {
            const downloads = await getUserDownloads();
            const record = downloads.find(d => d.applicationId === app.id);
            setDownloadStatus(record || null);
        } catch (err) {
            console.error("Failed to check download", err);
        }
    };

    const handleDownload = async () => {
        try {
            await downloadApp(app.id);
            checkDownload();
            if (onDownloadSuccess) {
                onDownloadSuccess();
            }
        } catch (err) {
            console.error("Download/update failed", err);
        }
    };

    let buttonText = "Download";
    let disabled = false;

    if (downloadStatus) {

        const installedVersion = parseFloat(downloadStatus.version);
        const storeVersion = parseFloat(app.version);

        if (storeVersion > installedVersion) {
            buttonText = "Update";
        } else {
            buttonText = "Open";
            disabled = false;
        }

    }

    return (

        <div className="col-md-3 mb-4">

            <div className="card h-100 shadow-sm">

                <div className="card-body d-flex flex-column">

                    {/* APP ICON */}
                    <div className="text-center mb-3">

                        <img
                            src={logo}
                            alt="App Logo"
                            style={{
                                width: "70px",
                                height: "70px",
                                objectFit: "cover",
                                borderRadius: "12px"
                            }}
                        />

                    </div>

                    {/* APP NAME */}
                    <h5 className="card-title fw-bold text-center">
                        {app.name}
                    </h5>

                    {/* CATEGORY */}
                    <p className="text-muted text-center mb-1">
                        {app.category?.name}
                    </p>

                    {/* RATING */}
                    <p className="text-center mb-1">
                        ⭐ {app.rating}
                    </p>

                    {/* DOWNLOADS */}
                    <p className="text-center mb-3">
                        ⬇ {app.downloadCount}
                    </p>

                    {/* ACTION BUTTONS */}
                    <div className="mt-auto d-flex justify-content-center gap-2">

                        <Link
                            className="btn btn-outline-primary btn-sm"
                            to={`/application/${app.id}`}
                        >
                            View Details
                        </Link>

                        {role !== "ROLE_ADMIN" && (
                            <button
                                className={`btn btn-sm ${buttonText === "Update"
                                    ? "btn-warning"
                                    : buttonText === "Open"
                                        ? "btn-success"
                                        : "btn-primary"
                                    }`}
                                onClick={handleDownload}
                                disabled={disabled}
                            >
                                {buttonText}
                            </button>
                        )}

                    </div>

                    {/* ADMIN BUTTONS */}
                    {role === "ROLE_ADMIN" && (

                        <div className="mt-3 d-flex justify-content-center gap-2">

                            <button className="btn btn-warning btn-sm">
                                Edit
                            </button>

                            <button className="btn btn-danger btn-sm">
                                Delete
                            </button>

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default ApplicationCard;