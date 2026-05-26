import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthProvider";

export const AuthStatus = () => {
	const auth = useAuth();
	const navigate = useNavigate();
	const location = useLocation();

	const handleSignout = () => {
		auth.signout(() => {
			navigate("/login");
		});
	};

	if (!auth || auth.user === null) {
		return (
			<div>
				<p>You are not logged in.</p>
				{location.pathname === "/" && (
					<button onClick={() => navigate("/login")}>Login</button>
				)}
			</div>
		);
	}

	return (
		<p>
			Welcome user {auth.user}
			<button onClick={handleSignout}>Sign out</button>
		</p>
	);
};
