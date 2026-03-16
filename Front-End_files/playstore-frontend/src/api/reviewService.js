import reviewApi from "./reviewAxios";
export const getReviewsByAppId = async (appId) => {
    const res = await reviewApi.get(`/reviews/application/${appId}`);
    return res.data;
};

export const submitReview = async (review) => {
    const res = await reviewApi.post("/reviews", review);
    return res.data;
};