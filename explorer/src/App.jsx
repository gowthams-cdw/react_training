import { BrowserRouter, Route, Routes } from "react-router-dom";
import { routesConstant } from "@/constants";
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
					<Route path={routesConstant.home} element={<Home />} />
					<Route
						path={`${routesConstant.explore}/:placeId`}
						element={<Explore />}
					/>
					<Route path={routesConstant.hotels} element={<Hotels />} />
					<Route path={routesConstant.bikeRentals} element={<BikeRentals />} />
					<Route path={routesConstant.restaurants} element={<Restaurants />} />
					<Route path={routesConstant.all} element={<NotFound />} />
				</Routes>
			</LocationProvider>
		</BrowserRouter>
	);
};

export default App;
