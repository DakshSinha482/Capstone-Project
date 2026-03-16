import reviewApi from "./reviewAxios";

export const getUserNotifications = async () => {
    const response = await reviewApi.get("/reviews/notifications");
    return response.data;
};