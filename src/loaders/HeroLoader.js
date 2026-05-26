import { getCharacter } from "../api";

export const heroLoader = async ({ params }) => {
	const hero = await getCharacter(params.heroId);

	return hero;
};
