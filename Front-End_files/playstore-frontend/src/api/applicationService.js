import applicationApi from "./applicationAxios";

const BASE_URL = "/applications";

export const getAllApplications = async () => {
    const res = await applicationApi.get(BASE_URL);
    return res.data;
};

export const searchApplications = async (name) => {
    const res = await applicationApi.get(`${BASE_URL}/search?name=${name}`);
    return res.data;
};
export const getApplicationById = async (id) => {
    const response = await applicationApi.get(`${BASE_URL}/${id}`);
    return response.data;
}

export const getApplicationsByCategory = async (category) => {
    const res = await applicationApi.get(`${BASE_URL}/category/${category}`);
    return res.data;
};

export const getTopRated = async () => {
    const res = await applicationApi.get(`${BASE_URL}/top-rated`);
    return res.data;
};

export const getTopDownloads = async () => {
    const res = await applicationApi.get(`${BASE_URL}/top-downloads`);
    return res.data;
};
export const deleteApplication = async (id) => {
    const res = await applicationApi.delete(`${BASE_URL}/${id}`);
    return res.data;
};
export const toggleVisibility = async (id, visible) => {
    const res = await applicationApi.put(`${BASE_URL}/${id}/visibility?visible=${visible}`);
    return res.data;
};
export const createApplication = async (data) => {
    const res = await applicationApi.post("/applications", data);
    return res.data;
};

export const updateApplication = async (id, data) => {
    const res = await applicationApi.put(`/applications/${id}`, data);
    return res.data;
};

export const filterByRating = async (rating) => {
  const res = await applicationApi.get(`/applications/filter/rating?rating=${rating}`);
  return res.data;
};