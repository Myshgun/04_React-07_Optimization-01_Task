import { useLoaderData } from "react-router";

export const EpisodePage = () => {
	const { name, air_date, episode, created } = useLoaderData();

	return (
		<section>
			<h2>Название: {name}</h2>
			<p>Дата выхода: {air_date}</p>
			<p>Номер: {episode}</p>
			<p>Дата создания: {created}</p>
		</section>
	);
};
