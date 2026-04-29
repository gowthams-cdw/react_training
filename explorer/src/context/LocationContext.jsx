import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { errorsConstant, routesConstant } from "@/constants";
import { fetchAllLocations } from "@/services";

const LocationContext = createContext(null);

export const LocationProvider = ({ children }) => {
	const [locations, setLocations] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		const fetchLocations = async () => {
			setIsLoading(true);

			try {
				const response = await fetchAllLocations();
				setLocations(response.data);
			} catch (error) {
				console.error("Error fetching locations:", error);
				navigate(routesConstant.notFound);
			} finally {
				setIsLoading(false);
			}
		};

		fetchLocations();
	}, [navigate]);

	return (
		<LocationContext.Provider value={{ locations, isLoading }}>
			{children}
		</LocationContext.Provider>
	);
};

export const useLocations = () => {
	const context = useContext(LocationContext);

	if (!context) {
		throw new Error(errorsConstant.locationContextError);
	}

	return context;
};
