import { createBrowserRouter } from "react-router";
import App from "./App";
import {
	EpisodePage,
	Episodes,
	Heroes,
	HeroPage,
	Home,
	LocationPage,
	Locations,
	Login,
	NotFound,
} from "./pages";

import { heroesLoader } from "./loaders/HeroesLoader";
import { locationsLoader } from "./loaders/LocationsLoader";
import { episodesLoader } from "./loaders/EpisodesLoader";

import { heroLoader } from "./loaders/HeroLoader";
import { episodeLoader } from "./loaders/EpisodeLoader";
import { locationLoader } from "./loaders/LocationLoader";
import { PrivateRoute } from "./components";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		errorElement: <NotFound />,
		children: [
			{
				index: true,
				element: (
					<PrivateRoute>
						<Home />
					</PrivateRoute>
				),
			},
			{
				path: "login",
				element: <Login />,
			},
			{
				element: (
					<PrivateRoute>
						<Home />
					</PrivateRoute>
				),
				children: [
					{
						path: "heroes",
						element: <Heroes />,
						loader: heroesLoader,
						children: [
							{
								path: ":heroId",
								element: <HeroPage />,
								loader: heroLoader,
							},
						],
					},
					{
						path: "locations",
						element: <Locations />,
						loader: locationsLoader,
						children: [
							{
								path: ":locationId",
								element: <LocationPage />,
								loader: locationLoader,
							},
						],
					},
					{
						path: "episodes",
						element: <Episodes />,
						loader: episodesLoader,
						children: [
							{
								path: ":episodeId",
								element: <EpisodePage />,
								loader: episodeLoader,
							},
						],
					},
				],
			},
		],
	},
]);
