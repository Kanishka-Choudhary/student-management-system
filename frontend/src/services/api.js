import axios from "axios";

const api = axios.create({
    baseURL: "https://student-management-system-pk8g.onrender.com"
});

export default api;