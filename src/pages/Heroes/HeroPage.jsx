import { useLoaderData } from "react-router";

export const HeroPage = () => {
	const { name, status, species, type, gender, image, created } =
		useLoaderData();

	return (
		<section>
			<h2>Герой: {name}</h2>
			<p>Статус: {status}</p>
			<p>Вид: {species}</p>
			<p>Тип: {type}</p>
			<p>Пол: {gender}</p>
			<img src={image} alt={name} />
			<p>Создан: {created}</p>
		</section>
	);
};
