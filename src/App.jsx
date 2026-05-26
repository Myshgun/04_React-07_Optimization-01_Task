import { Suspense } from "react";
import { Outlet } from "react-router";
import { AuthStatus } from "./components";

import "./App.css";

function Spinner() {
	return <div>Загрузка...</div>;
}

function App() {
	return (
		<>
			<h1>Добро пожаловать на сайт Рика и Морти!</h1>
			<AuthStatus />
			<Suspense fallback={<Spinner />}>
				<Outlet />
			</Suspense>
		</>
	);
}

export default App;
