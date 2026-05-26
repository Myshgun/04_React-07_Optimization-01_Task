import { getEpisode } from "../api";

export const episodeLoader = async ({ params }) => {
	const episode = await getEpisode(params.episodeId);

	return episode;
};
