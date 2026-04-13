import axios from "axios";

const axiosInstance = axios.create({
	baseURL: "https://nijin-server.vercel.app/api/explorer",
	timeout: 10000,
	headers: {
		"Content-Type": "application/json",
	},
});

export default axiosInstance;
