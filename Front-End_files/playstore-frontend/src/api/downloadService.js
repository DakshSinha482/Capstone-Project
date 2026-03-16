import reviewApi from "./reviewAxios";

export const getUserDownloads = async () => {
    const response = await reviewApi.get("/reviews/downloads");
    return response.data;
}

export const downloadApp = async (appId) => {
    const res = await reviewApi.post(`/reviews/download/${appId}`);
    return res.data;
};
