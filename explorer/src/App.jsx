import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LocationProvider } from "@/context";
import {
	BikeRentals,
	Explore,
	Home,
	Hotels,
	NotFound,
	Restaurants,
} from "./pages";

const App = () => {
	return (
		<BrowserRouter>
			{/* location provider for accessing locations */}
			<LocationProvider>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/explore/:placeId" element={<Explore />} />
					<Route path="/hotels" element={<Hotels />} />
					<Route path="/bike-rentals" element={<BikeRentals />} />
					<Route path="/restaurants" element={<Restaurants />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</LocationProvider>
		</BrowserRouter>
	);
};

export default App;
