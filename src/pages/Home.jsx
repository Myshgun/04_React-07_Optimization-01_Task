import { Suspense } from "react";
import { NavLink, Outlet } from "react-router";
import { ErrorBoundary } from "../components";

const ExtendedLink = ({ to, children }) => (
	<NavLink
		style={({ isActive }) => {
			if (isActive) {
				return { color: "red" };
			}
		}}
		to={to}
	>
		{children}
	</NavLink>
);

export const Home = () => {
	return (
		<>
			<ul>
				<li>
					<ExtendedLink to="/">Главная</ExtendedLink>
				</li>
				<li>
					<ExtendedLink to="heroes">Герои</ExtendedLink>
				</li>
				<li>
					<ExtendedLink to="locations">Локации</ExtendedLink>
				</li>
				<li>
					<ExtendedLink to="episodes">Эпизоды</ExtendedLink>
				</li>
			</ul>
			<ErrorBoundary>
				<Suspense fallback={<p>Загрузка страницы...</p>}>
					<Outlet />
				</Suspense>
			</ErrorBoundary>
		</>
	);
};
