import axios from "axios";

const API_BASE_URL = "https://lzmqrlddtkpzhnlgjlwq.supabase.co/functions/v1/products-api";

export const productService = {
    getAll: (page = 1, limit = 10, search = "") =>
        axios.get(`${API_BASE_URL}?page=${page}&limit=${limit}&search=${search}`),
    create: (data) => axios.post(API_BASE_URL, data),
    update: (id, data) => axios.put(`${API_BASE_URL}/${id}`, data),
    remove: (id) => axios.delete(`${API_BASE_URL}/${id}`),
};