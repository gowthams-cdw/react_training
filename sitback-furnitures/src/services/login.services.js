import { filePathsConstants } from "@/constants";
import { readJson } from "@/utils";

export const login = async (username, password) => {
	const users = await readJson(filePathsConstants.loginJson);
	return users.find(
		(user) => user.username === username && user.password === password,
	);
};
