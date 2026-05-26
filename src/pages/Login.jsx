import { useAuth } from "../context/AuthProvider";
import { useLocation, useNavigate } from "react-router";

export const Login = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const auth = useAuth();

	const from = location.state?.from || "/";

	const handleSubmit = (event) => {
		event.preventDefault();

		const formData = new FormData(event.currentTarget);
		const username = formData.get("username");

		auth.signin(username, () => {
			navigate(from, {
				replace: true,
			});
		});
	};

	return (
		<>
			<form onSubmit={handleSubmit}>
				<label>
					Username: <input type="text" name="username" />
				</label>
				<button type="submit">Login</button>
			</form>
		</>
	);
};
