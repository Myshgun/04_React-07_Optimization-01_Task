import { Outlet, useNavigation, useLocation } from "react-router";
import { AuthStatus } from "./components";

import "./App.css";

function Spinner() {
	return <div>Загрузка...</div>;
}

function App() {
	const navigation = useNavigation();
	const location = useLocation();

	const isChangingSection = () => {
		if (navigation.state !== "loading" || !navigation.location) {
			return false;
		}

		const currentPath = location.pathname;
		const nextPath = navigation.location.pathname;

		const currentRoot = "/" + currentPath.split("/")[1];
		const nextRoot = "/" + nextPath.split("/")[1];

		return currentRoot !== nextRoot;
	};

	const showGlobalSpinner = isChangingSection();

	return (
		<>
			<h1>Добро пожаловать на сайт Рика и Морти!</h1>
			<AuthStatus />
			{showGlobalSpinner ? <Spinner /> : <Outlet />}
		</>
	);
}

export default App;
