// import { apiClient } from "@/api";

import axios from "axios";
// import { filePathsConstants } from "@/constants";
// import { readJson } from "@/utils";

export const getProductsByCategory = async (category) => {
	// await apiClient.get(`?category=${category}`);

	// const products = await readJson(filePathsConstants.mockDataJson);
	// return products.filter((product) => product.category === category);

	const products = await axios.get(import.meta.env.VITE_PRODUCT_URL);
	return products.data.filter((product) => product.category === category);
};
