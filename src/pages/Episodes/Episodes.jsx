import { Link, useLoaderData, Outlet, useNavigation } from "react-router";

export const Episodes = () => {
	const episodes = useLoaderData();
	const navigation = useNavigation();

	return (
		<>
			<ul>
				{episodes.map((episode) => (
					<li key={episode.id}>
						<Link to={`${episode.id}`}>{episode.name}</Link>
					</li>
				))}
			</ul>
			{navigation.state === "loading" ? (
				<p>Загрузка эпизода...</p>
			) : (
				<Outlet />
			)}
		</>
	);
};
