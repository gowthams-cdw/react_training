// import { apiClient } from "@/api";
import { filePathsConstants } from "@/constants";
import { readJson } from "@/utils";

export const getProductsByCategory = async (category) => {
	// await apiClient.get(`?category=${category}`);

	const products = await readJson(filePathsConstants.mockDataJson);
	return products.filter((product) => product.category === category);
};
