// function to parse json from a file
export const readJson = async (filePath) => {
	try {
		// check the existance of filepath
		if (!filePath) {
			throw new Error("Filepath is required.");
		}

		// fetch file
		const response = await fetch(filePath);

		// check for response status
		if (!response.ok) {
			throw new Error("Failed to fetch file.");
		}

		// convert the response to json and rturn it
		const data = await response.json();
		return data;
	} catch (error) {
		throw new Error(`Failed to parse JSON ${error.message}`);
	}
};
