import axios from "axios";
import apiClient from "@/api/index.js";

export const fetchAllLocations = async () => await apiClient.get("");

export const fetchLocation = async (locationId) =>
	await apiClient.get(`/places/${locationId}`);

export const fetchLocationWeather = async (locationName) =>
	await axios.get(
		`https://api.openweathermap.org/data/2.5/weather?q=${locationName}&appid=${import.meta.env.VITE_WEATHER_API}&units=metric`,
	);
