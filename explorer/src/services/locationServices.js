import apiClient from "@/api/index.js";

export const fetchAllLocations = async () => await apiClient.get("");

export const fetchLocation = async (locationId) =>
	await apiClient.get(`/places/${locationId}`);
