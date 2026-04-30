import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { routesConstants } from "@/constants";
import { useAuth } from "@/context";

const ProtectedRoute = () => {
	const navigate = useNavigate();
	const { isLoggedIn } = useAuth();

	useEffect(() => {
		if (!isLoggedIn) {
			navigate(routesConstants.login);
		}
	}, [isLoggedIn, navigate]);

	return isLoggedIn ? <Outlet /> : null;
};

export default ProtectedRoute;
