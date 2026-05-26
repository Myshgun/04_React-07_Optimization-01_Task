/* eslint-disable react-refresh/only-export-components */

import { lazy } from "react";
import { createBrowserRouter } from "react-router";
import App from "./App";

import { heroLoader } from "./loaders/HeroLoader";
import { episodeLoader } from "./loaders/EpisodeLoader";
import { locationLoader } from "./loaders/LocationLoader";
import { PrivateRoute } from "./components";

const Home = lazy(() =>
	import("./pages/Home").then((m) => ({ default: m.Home })),
);
const Login = lazy(() =>
	import("./pages/Login").then((m) => ({ default: m.Login })),
);
const NotFound = lazy(() =>
	import("./pages/NotFound").then((m) => ({ default: m.NotFound })),
);
const Heroes = lazy(() =>
	import("./pages/Heroes/Heroes").then((m) => ({ default: m.Heroes })),
);
const HeroPage = lazy(() =>
	import("./pages/Heroes/HeroPage").then((m) => ({ default: m.HeroPage })),
);
const Locations = lazy(() =>
	import("./pages/Locations/Locations").then((m) => ({
		default: m.Locations,
	})),
);
const LocationPage = lazy(() =>
	import("./pages/Locations/LocationPage").then((m) => ({
		default: m.LocationPage,
	})),
);
const Episodes = lazy(() =>
	import("./pages/Episodes/Episodes").then((m) => ({ default: m.Episodes })),
);
const EpisodePage = lazy(() =>
	import("./pages/Episodes/EpisodePage").then((m) => ({
		default: m.EpisodePage,
	})),
);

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
