import { createContext, useContext, useState } from "react";
import { contextsConstants } from "@/constants";
import { login as loginService } from "@/services";

const authContext = createContext(null);

const AuthProvider = ({ children }) => {
	const [isLoading, setIsLoading] = useState(false);
	const [loggedInUser, setLoggedInUser] = useState(null);

	const login = async (username, password) => {
		try {
			setIsLoading(true);
			const user = await loginService(username, password);
			if (!user) {
				throw new Error("user not found.");
			}

			setLoggedInUser(username);
		} catch (error) {
			throw new Error(`Cannot login: ${error.message}`);
		} finally {
			setIsLoading(false);
		}
	};

	const logOut = () => setLoggedInUser(null);

	return (
		<authContext.Provider
			value={{ login, logOut, isLoading, loggedInUser }}
		>
			{children}
		</authContext.Provider>
	);
};

export const useAuth = () => {
	const context = useContext(authContext);

	if (!context) {
		throw new Error(contextsConstants.invalidAuthContextUsage);
	}

	return context;
};

export default AuthProvider;
