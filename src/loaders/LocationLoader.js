import { getLocation } from "../api";

export const locationLoader = async ({ params }) => {
	const location = await getLocation(params.locationId);

	return location;
};
