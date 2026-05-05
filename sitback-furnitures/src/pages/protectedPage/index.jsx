import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { routesConstants } from "@/constants";
import { useAuth } from "@/context";

const ProtectedRoute = () => {
	const navigate = useNavigate();
	const { loggedInUser } = useAuth();

	useEffect(() => {
		if (!loggedInUser) {
			navigate(routesConstants.login);
		}
	}, [loggedInUser, navigate]);

	return loggedInUser ? <Outlet /> : null;
};

export default ProtectedRoute;
