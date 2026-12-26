import axiosInstance from "../utils/axiosInstance"

export const createShortUrl = async (url,slug) =>{
    const {data} = await axiosInstance.post("/api/create",{url,slug})
    return data.shortUrl
}
export const getClickAnalytics = async () => {
    const { data } = await axiosInstance.get("/api/user/analytics/clicks");
    return data.analytics;
};
