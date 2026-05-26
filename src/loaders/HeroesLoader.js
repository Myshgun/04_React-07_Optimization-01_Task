import { fetchCharacters } from "../api";

export const heroesLoader = async () => {
	const heroes = await fetchCharacters();

	return heroes;
};
