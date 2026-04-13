import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Explore, Home, NotFound } from "./pages";

const App = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/explore/:placeId" element={<Explore />} />
				<Route path="*" element={<NotFound />} />
			</Routes>
		</BrowserRouter>
	);
};

export default App;
