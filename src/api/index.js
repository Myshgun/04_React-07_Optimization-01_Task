export const fetchCharacters = async () => {
	await new Promise((resolve) => setTimeout(resolve, 1000));
	const characters = await import("../data/characters.json");

	return characters.default;
};

export const getCharacter = async (id) => {
	await new Promise((resolve) => setTimeout(resolve, 1000));
	const characters = await import("../data/characters.json");

	return characters.default[id - 1];
};

export const fetchEpisodes = async () => {
	await new Promise((resolve) => setTimeout(resolve, 1000));
	const episodes = await import("../data/episode.json");

	return episodes.default;
};

export const getEpisode = async (id) => {
	await new Promise((resolve) => setTimeout(resolve, 1000));
	const episodes = await import("../data/episode.json");

	return episodes.default[id - 1];
};

export const fetchLocations = async () => {
	await new Promise((resolve) => setTimeout(resolve, 1000));
	const locations = await import("../data/location.json");

	return locations.default;
};

export const getLocation = async (id) => {
	await new Promise((resolve) => setTimeout(resolve, 1000));
	const locations = await import("../data/location.json");

	return locations.default[id - 1];
};
