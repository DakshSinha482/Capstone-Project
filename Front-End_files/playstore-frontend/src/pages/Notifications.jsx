import { useEffect, useState } from "react";
import { getUserNotifications } from "../api/notificationService";

function Notifications() {

    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {
        try {
            const data = await getUserNotifications();
            setNotifications(data);
        } catch (error) {
            console.error("Failed to load notifications", error);
        }
    };

    return (

        <div className="container mt-4">

            <h2 className="mb-4 fw-bold">Your Notifications</h2>

            {notifications.length === 0 ? (

                <p className="text-muted">No notifications yet.</p>

            ) : (

                <div>

                    {notifications.map((n) => (

                        <div
                            key={n.id}
                            className="alert alert-info d-flex justify-content-between align-items-center"
                        >

                            <div>

                                <p className="mb-1">
                                    {n.message}
                                </p>

                                <small className="text-muted">
                                    {n.createdDate}
                                </small>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );
}

export default Notifications;