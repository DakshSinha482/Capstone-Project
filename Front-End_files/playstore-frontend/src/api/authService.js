import authApi from "./authAxios";

export const loginUser = async (credentials) => {
    const response = await authApi.post("/auth/login", credentials);
    return response.data;
};

export const registerUser = async (data) => {
    const response = await authApi.post("/auth/register", data);
    return response.data;
};