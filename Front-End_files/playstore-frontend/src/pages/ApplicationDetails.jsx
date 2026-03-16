import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getApplicationById } from "../api/applicationService";
import { getReviewsByAppId, submitReview } from "../api/reviewService";
import { downloadApp, getUserDownloads } from "../api/downloadService";
import { useAuth } from "../context/AuthContext";
import { jwtDecode } from "jwt-decode";

function ApplicationDetails() {

    const { id } = useParams();
    const { token } = useAuth();

    const [app, setApp] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [downloadStatus, setDownloadStatus] = useState(null);
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchApp();
    }, [id]);

    const fetchApp = async () => {
        try {

            const data = await getApplicationById(id);
            const reviewData = await getReviewsByAppId(id);
            const downloads = await getUserDownloads();

            const record = downloads.find(
                d => d.applicationId === Number(id)
            );

            setDownloadStatus(record || null);
            setApp(data);
            setReviews(reviewData);

        } catch (err) {
            console.error("Failed to load app", err);
        }
    };

    if (!app) {
        return <p className="text-center mt-5">Loading...</p>;
    }

    const handleDownload = async () => {
        try {

            const wasUpdate =
                downloadStatus && downloadStatus.version !== app.version;

            await downloadApp(id);

            if (wasUpdate) {
                setMessage(`${app.name} updated successfully!`);
            } else {
                setMessage(`${app.name} downloaded successfully!`);
            }

            setTimeout(() => {
                fetchApp();
            }, 500);

            setTimeout(() => {
                setMessage("");
            }, 3000);

        } catch (err) {
            console.error("Download/Update failed", err);
        }
    };

    const handleSubmitReview = async () => {

        if (!comment.trim()) {
            alert("Comment Required");
            return;
        }

        try {

            const token = localStorage.getItem("token");
            const decoded = jwtDecode(token);

            const reviewData = {
                applicationId: id,
                username: decoded.sub,
                rating: rating,
                comment: comment
            };

            await submitReview(reviewData);

            setComment("");
            setRating(5);

            fetchApp();

        } catch (err) {
            alert(err.response?.data?.message || "You already reviewed this app");
        }
    };

    let buttonText = "Download";

    if (downloadStatus) {
        if (downloadStatus.version === app.version) {
            buttonText = "Open";
        } else {
            buttonText = "Update";
        }
    }

    const buttonStyle =
        buttonText === "Open"
            ? "btn-success"
            : buttonText === "Update"
                ? "btn-warning"
                : "btn-primary";

    return (

        <div className="container mt-4">

            {/* APP HEADER */}
            <div className="d-flex justify-content-between align-items-start mb-3">

                <div>
                    <h1 className="fw-bold">{app.name}</h1>

                    <div className="text-muted mt-2">
                        <span className="me-3">
                            ⭐ {app.rating}({reviews.length} reviews)
                        </span>
                        <span>
                            ⬇ {app.downloadCount} downloads
                        </span>
                    </div>
                </div>

                {token && (
                    <button
                        className={`btn ${buttonStyle}`}
                        onClick={handleDownload}
                    >
                        {buttonText}
                    </button>
                )}

            </div>

            {/* SUCCESS MESSAGE */}
            {message && (
                <div className="alert alert-success">
                    ✔ {message}
                </div>
            )}

            <hr />

            {/* APP DETAILS */}
            <div className="mb-4">

                <h5 className="fw-bold">Description</h5>
                <p>{app.description}</p>

                <div className="row">

                    <div className="col-md-4">
                        <p><strong>Version:</strong> {app.version}</p>
                    </div>

                    <div className="col-md-4">
                        <p><strong>Category:</strong> {app.category?.name}</p>
                    </div>

                    <div className="col-md-4">
                        <p><strong>Owner:</strong> {app.ownerName}</p>
                    </div>

                    <div className="col-md-4">
                        <p><strong>Release Date:</strong> {app.releaseDate}</p>
                    </div>

                </div>

            </div>

            <hr />

            {/* REVIEWS */}
            <h3 className="fw-bold mb-3">Reviews</h3>

            {reviews.length === 0 && (
                <p className="text-muted">No reviews yet</p>
            )}

            {reviews.map(review => (
                <div
                    key={review.id}
                    className="card mb-3 shadow-sm"
                >
                    <div className="card-body">

                        <div className="fw-bold mb-2">
                            ⭐ {review.rating}
                        </div>

                        <p className="mb-1">{review.comment}</p>

                        <small className="text-muted">
                            by {review.username}
                        </small>

                    </div>
                </div>
            ))}

            {/* REVIEW FORM SECTION */}
            <hr className="my-5" />

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="card shadow-sm">

                        <div className="card-header fw-bold bg-light">
                            Write a Review
                        </div>

                        <div className="card-body">

                            {!token && (
                                <p className="text-muted mb-0">
                                    Please login to write a review
                                </p>
                            )}

                            {token && (
                                <>

                                    <div className="mb-3">

                                        <label className="form-label fw-semibold">
                                            Rating
                                        </label>

                                        <select
                                            className="form-select"
                                            value={rating}
                                            onChange={(e) => setRating(Number(e.target.value))}
                                        >
                                            <option value="5">5 ⭐ Excellent</option>
                                            <option value="4">4 ⭐ Good</option>
                                            <option value="3">3 ⭐ Average</option>
                                            <option value="2">2 ⭐ Poor</option>
                                            <option value="1">1 ⭐ Terrible</option>
                                        </select>

                                    </div>

                                    <div className="mb-4">

                                        <label className="form-label fw-semibold">
                                            Your Review
                                        </label>

                                        <textarea
                                            className="form-control"
                                            rows="4"
                                            placeholder="Share your experience with this app..."
                                            value={comment}
                                            onChange={(e) => setComment(e.target.value)}
                                        />

                                    </div>

                                    <button
                                        className="btn btn-primary w-100"
                                        onClick={handleSubmitReview}
                                        disabled={!comment.trim()}
                                    >
                                        Submit Review
                                    </button>

                                </>
                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ApplicationDetails;