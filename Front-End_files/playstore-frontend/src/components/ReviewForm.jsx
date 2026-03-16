import { useState } from "react";
import { submitReview } from "../api/reviewService";

function ReviewForm({ appId, refreshReviews }) {

    const [form, setForm] = useState({
        username: "",
        rating: 5,
        comment: "",
        applicationId: appId
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await submitReview(form);
            refreshReviews();

            setForm({
                username: "",
                rating: 5,
                comment: "",
                applicationId: appId
            });

        } catch (err) {
            console.error(err);
        }
    };

    return (

        <form onSubmit={handleSubmit}>

            <input
                name="username"
                placeholder="Your name"
                value={form.username}
                onChange={handleChange}
                required
            />

            <input
                name="rating"
                type="number"
                min="1"
                max="5"
                value={form.rating}
                onChange={handleChange}
            />

            <textarea
                name="comment"
                placeholder="Write review"
                value={form.comment}
                onChange={handleChange}
            />

            <button type="submit">
                Submit Review
            </button>

        </form>
    );
}

export default ReviewForm;