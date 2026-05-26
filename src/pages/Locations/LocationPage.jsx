import { useLoaderData } from "react-router";

export const LocationPage = () => {
	const { name, type, dimension, created } = useLoaderData();

	return (
		<section>
			<h2>Название: {name}</h2>
			<p>Тип: {type}</p>
			<p>Измерение: {dimension}</p>
			<p>Зарождение: {created}</p>
		</section>
	);
};
