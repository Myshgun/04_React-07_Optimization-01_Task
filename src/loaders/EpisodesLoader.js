import { fetchEpisodes } from "../api";

export const episodesLoader = async () => {
	const episodes = await fetchEpisodes();

	return episodes;
};
