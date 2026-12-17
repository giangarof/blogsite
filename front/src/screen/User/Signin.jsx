import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useOutletContext } from "react-router-dom";

import {
	Alert,
	Box,
	TextField,
	Stack,
	Button,
	Typography,
	Paper,
	InputAdornment,
	IconButton,
	Link,
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import axios from "axios";

const styles = {
	container: {
		minHeight: "85vh",
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		px: 2,
	},
	paper: {
		width: "100%",
		maxWidth: 420,
		p: 4,
		borderRadius: 3,
	},
	submitButton: {
		py: 1.2,
		borderRadius: 2,
	},
};

export default function Signin() {
	const { fetchProfile } = useOutletContext();
	const navigate = useNavigate();

	const [user, setUser] = useState({
		email: "",
		password: "",
	});

	const [errorMsg, setErrorMsg] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [loading, setLoading] = useState(false);

	const handleChange = (event) => {
		const { name, value } = event.target;

		setUser((prevUser) => ({
			...prevUser,
			[name]: value,
		}));
		
	};

	const login = async (event) => {
		event.preventDefault();

		setErrorMsg("");
		setLoading(true);

		try {
			await axios.post("/api/user/signin", user);

			toast.success("Welcome back!");
			const res = await fetchProfile();
			console.log(res)

			navigate("/");
		} catch (error) {
			// console.error("Sign-in failed:", error);
			toast.error("Invalid credentials")
		} finally {
			setLoading(false);
		}
	};

	return (
		<Box component="main" sx={styles.container}>
			<Paper elevation={6} sx={styles.paper}>
				<Box component="form" onSubmit={login}>
					<Stack spacing={3} sx={{ mb: 3 }}>
						<Box sx={{ textAlign: "center" }}>
							<Typography variant="h5" fontWeight={600}>
								Welcome Back
							</Typography>

							<Typography variant="body2" color="text.secondary">
								Sign in to continue
							</Typography>
						</Box>

						<TextField
							fullWidth
							required
							label="Email"
							type="email"
							name="email"
							autoComplete="email"
							value={user.email}
							onChange={handleChange}
						/>

						<TextField
							fullWidth
							required
							label="Password"
							name="password"
							autoComplete="current-password"
							type={showPassword ? "text" : "password"}
							value={user.password}
							onChange={handleChange}
							slotprops={{
								input: {
									endAdornment: (
										<InputAdornment position="end">
											<IconButton
												type="button"
												aria-label={
													showPassword ? "Hide password" : "Show password"
												}
												onClick={() => setShowPassword((visible) => !visible)}
												edge="end"
											>
												{showPassword ? <VisibilityOff /> : <Visibility />}
											</IconButton>
										</InputAdornment>
									),
								},
							}}
						/>

						{errorMsg && (
							<Alert severity="error" role="alert">
								{errorMsg}
							</Alert>
						)}

						<Button
							variant="contained"
							size="large"
							fullWidth
							type="submit"
							disabled={loading}
							sx={styles.submitButton}
						>
							{loading ? "Signing in..." : "Sign In"}
						</Button>
					</Stack>

					<Link component={RouterLink} to="/recover">
						Forgot password?
					</Link>
				</Box>
			</Paper>
		</Box>
	);
}
