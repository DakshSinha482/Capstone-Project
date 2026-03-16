function ReviewCard({ review }) {

    return (

        <div style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "5px"
        }}>

            <p>⭐ {review.rating}</p>

            <p>{review.comment}</p>

            <p style={{ fontSize: "12px", color: "gray" }}>
                by {review.username}
            </p>

        </div>

    );

}

export default ReviewCard;