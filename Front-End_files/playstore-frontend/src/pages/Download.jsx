import { useState, useEffect } from "react";
import { getUserDownloads } from "../api/downloadService";
import { getApplicationById } from "../api/applicationService";
import logo from "../image/logo.jpg";

function Downloads() {

    const [downloads, setDownloads] = useState([]);

    useEffect(() => {
        loadDownloads();
    }, []);

    const loadDownloads = async () => {
        try {

            const data = await getUserDownloads();

            // fetch app details for each download
            const downloadsWithApps = await Promise.all(
                data.map(async (download) => {

                    try {

                        const app = await getApplicationById(download.applicationId);

                        return {
                            ...download,
                            appName: app.name
                        };

                    } catch {

                        return {
                            ...download,
                            appName: "Unknown App"
                        };

                    }

                })
            );

            setDownloads(downloadsWithApps);

        }
        catch (error) {
            console.error("Failed to load the downloads", error);
        }
    };

    return (

        <div className="container mt-4">

            <h2 className="mb-4 fw-bold">My Downloads</h2>

            {downloads.length === 0 && (
                <p className="text-muted">No downloads yet</p>
            )}

            <div className="row">

                {downloads.map(download => (

                    <div className="col-md-4 mb-3" key={download.id}>

                        <div className="card shadow-sm h-100">

                            <div className="card-body d-flex align-items-center">

                                {/* APP LOGO */}
                                <img
                                    src={logo}
                                    alt="App Logo"
                                    style={{
                                        width: "60px",
                                        height: "60px",
                                        borderRadius: "12px",
                                        marginRight: "15px"
                                    }}
                                />

                                {/* APP INFO */}
                                <div>

                                    <h6 className="card-title mb-1">
                                        {download.appName}
                                    </h6>

                                    <small className="text-muted">
                                        Downloaded On
                                    </small>

                                    <p className="text-muted mb-0">
                                        {download.downloadDate}
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );
}

export default Downloads;