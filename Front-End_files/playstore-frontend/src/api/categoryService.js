import applicationAxios from "./applicationAxios";

export const getAllCategories = async () => {
    const res = await applicationAxios.get("/categories");
    return res.data;
};