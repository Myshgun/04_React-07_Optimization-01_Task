import { Link, useLoaderData, Outlet, useNavigation } from "react-router";

export const Locations = () => {
	const locations = useLoaderData();
	const navigation = useNavigation();

	return (
		<>
			<ul>
				{locations.map((location) => (
					<li key={location.id}>
						<Link to={`${location.id}`}>{location.name}</Link>
					</li>
				))}
			</ul>
			{navigation.state === "loading" ? (
				<p>Загрузка локации...</p>
			) : (
				<Outlet />
			)}
		</>
	);
};
