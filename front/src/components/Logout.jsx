import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

import { IconButton, Tooltip } from "@mui/material";

import LogoutIcon from "@mui/icons-material/Logout";

export default function Logout({ onLogout }) {
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);

	const logout = async () => {
		if (loading) return;

		setLoading(true);

		try {
			await axios.post("/api/user/logout");

			// localStorage.removeItem("profile");

			// Update the Navbar's authentication state.
			onLogout?.();
			toast.success("See you soon!");
			navigate("/", { replace: true });
		} catch (error) {
			// console.error(
			// 	"Logout failed:",
			// 	error.response?.data?.message || error.message,
			// );
			console.log(error)
		} finally {
			setLoading(false);
		}
	};

	return (
		<Tooltip title="Logout">
			<span>
				<IconButton
					color="inherit"
					aria-label="Logout"
					onClick={logout}
					disabled={loading}
				>
					<LogoutIcon />
				</IconButton>
			</span>
		</Tooltip>
	);
}
