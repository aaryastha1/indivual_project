import axios from "axios";


const api = axios.create({
baseURL: "http://localhost:5006/api", // matches backend
});


export default api;