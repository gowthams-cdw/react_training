import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Explore, Home } from "./pages";

const App = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/explore/:placeId" element={<Explore />} />
			</Routes>
		</BrowserRouter>
	);
};

export default App;
