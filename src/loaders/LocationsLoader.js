import { fetchLocations } from "../api";

export const locationsLoader = async () => {
	const locations = await fetchLocations();

	return locations;
};
