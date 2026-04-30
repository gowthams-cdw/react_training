import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { routesConstants } from "./constants";
import { AuthProvider, CartProvider } from "./context";
import {
	Categories,
	ConfirmOrder,
	Login,
	NotFound,
	Premium,
	ProtectedRoute,
} from "./pages";

const App = () => {
	return (
		<BrowserRouter>
			{/* provider to check authentication */}
			<AuthProvider>
				{/* providers for cart items and it's state */}
				<CartProvider>
					<Routes>
						<Route
							path={routesConstants.home}
							element={
								<Navigate
									to={`${routesConstants.categories}/couches`}
									replace
								/>
							}
						/>
						<Route
							path={`${routesConstants.categories}/:categoryId`}
							element={<Categories />}
						/>
						<Route path={routesConstants.login} element={<Login />} />

						<Route element={<ProtectedRoute />}>
							<Route path={routesConstants.premium} element={<Premium />} />
						</Route>

						<Route
							path={routesConstants.confirmOrder}
							element={<ConfirmOrder />}
						/>

						{/* not found */}
						<Route path={routesConstants.all} element={<NotFound />} />
					</Routes>
				</CartProvider>
			</AuthProvider>
		</BrowserRouter>
	);
};

export default App;
