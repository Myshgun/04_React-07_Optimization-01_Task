import { Navigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthProvider";

export const PrivateRoute = ({ children }) => {
	const auth = useAuth();
	const location = useLocation();

	if (!auth || auth.user === null) {
		return (
			<Navigate to="/login" state={{ from: location.pathname }} replace />
		);
	}

	return children;
};
