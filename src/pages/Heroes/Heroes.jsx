import { Link, useLoaderData, Outlet, useNavigation } from "react-router";

export const Heroes = () => {
	const heroes = useLoaderData();
	const navigation = useNavigation();

	return (
		<>
			<ul>
				{heroes.map((hero) => (
					<li key={hero.id}>
						<Link to={`${hero.id}`}>{hero.name}</Link>
					</li>
				))}
			</ul>
			{navigation.state === "loading" ? (
				<p>Загрузка героя...</p>
			) : (
				<Outlet />
			)}
		</>
	);
};
