import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

import {
	Alert,
	Box,
	Button,
	Container,
	Grid,
	Paper,
	Stack,
	TextField,
	Typography,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";

import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "../../quill.css";

import CircularIndeterminate from "../../components/Spinner";

const pageStyles = {
	minHeight: "100vh",
	py: { xs: 4, md: 8 },
	bgcolor: "#F7F7F5",
};

const cardStyles = {
	p: { xs: 3, sm: 4, md: 5 },
	borderRadius: 4,
	bgcolor: "#FFFFFF",
	border: "1px solid #E5E5E5",
	boxShadow: "0 8px 32px rgba(0, 0, 0, 0.04)",
};

const fieldStyles = {
	"& .MuiOutlinedInput-root": {
		borderRadius: 2,
		bgcolor: "#FFFFFF",
		"& fieldset": {
			borderColor: "#E5E5E5",
		},
		"&:hover fieldset": {
			borderColor: "#A3A3A3",
		},
		"&.Mui-focused fieldset": {
			borderColor: "#111111",
			borderWidth: 1,
		},
	},
	"& .MuiInputLabel-root.Mui-focused": {
		color: "#111111",
	},
};

const UserUpdate = () => {
	const navigate = useNavigate();

	const [user, setUser] = useState({
		name: "",
		username: "",
		email: "",
		about: "",
	});

	const [isLoading, setIsLoading] = useState(true);
	const [isSaving, setIsSaving] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");

	const fontOptions = ["sans-serif", "serif", "monospace"];

	const toolbarOptions = [
		[{ font: fontOptions }],
		[{ header: [1, 2, false] }],
		["bold", "italic", "underline", "strike"],
		["blockquote", "code-block"],
		[{ list: "ordered" }, { list: "bullet" }],
		[{ script: "sub" }, { script: "super" }],
		[{ indent: "-1" }, { indent: "+1" }],
		[{ direction: "rtl" }],
		[{ color: [] }, { background: [] }],
		[{ align: [] }],
		["clean"],
		["link", "image", "video"],
	];

	useEffect(() => {
		const fetchProfile = async () => {
			try {
				setError("");

				const res = await axios.get("/api/user/profile");
				const dataUser = res.data.user;

				setUser({
					name: dataUser.name ?? "",
					username: dataUser.username ?? "",
					email: dataUser.email ?? "",
					about: dataUser.about ?? "",
				});
			} catch (err) {
				console.error("Failed to fetch profile:", err);

				setError(
					err.response?.data?.message ||
						"Unable to load your profile. Please try again.",
				);
			} finally {
				setIsLoading(false);
			}
		};

		fetchProfile();
	}, []);

	const handleChange = (event) => {
		const { name, value } = event.target;

		setUser((prev) => ({
			...prev,
			[name]: value,
		}));

		setSuccess("");
		setError("");
	};

	const handleSubmit = async (event) => {
		event.preventDefault();

		setIsSaving(true);
		setError("");
		setSuccess("");

		try {
			const formData = {
				name: user.name,
				username: user.username,
				email: user.email,
				about: user.about,
			};

			await axios.put("/api/user/profile", formData);

			toast.success("User updated successfully");

			navigate("/profile");
		} catch (err) {
			console.error("Failed to update profile:", err);
			toast.error("Invalid to update")
			// setError(
			// 	err.response?.data?.message ||
			// 		"Unable to update your profile. Please try again.",
			// );
		} finally {
			setIsSaving(false);
		}
	};

	if (isLoading) {
		return (
			<Box sx={pageStyles}>
				<Container maxWidth="md">
					<Box sx={{ py: 10, textAlign: "center" }}>
						<CircularIndeterminate />
						<Typography sx={{ mt: 2, color: "#737373" }}>
							Loading your profile...
						</Typography>
					</Box>
				</Container>
			</Box>
		);
	}

	return (
		<Box sx={pageStyles}>
			<Container maxWidth="md">
				<Stack spacing={4}>
					<Box>
						<Button
							component={Link}
							to="/profile"
							startIcon={<ArrowBackIcon />}
							variant="outlined"
							sx={{
								color: "#111111",
								borderColor: "#D4D4D4",
								borderRadius: 2,
								px: 2.5,
								py: 1,
								textTransform: "none",
								fontWeight: 600,
								"&:hover": {
									bgcolor: "#111111",
									color: "#FFFFFF",
									borderColor: "#111111",
								},
							}}
						>
							Back to Profile
						</Button>
					</Box>

					<Box>
						<Stack
							direction="row"
							alignItems="center"
							spacing={1.5}
							sx={{ mb: 1.5 }}
						>
							<Box
								sx={{
									width: 46,
									height: 46,
									display: "grid",
									placeItems: "center",
									bgcolor: "#111111",
									color: "#FFFFFF",
									borderRadius: 2.5,
								}}
							>
								<PersonOutlineIcon />
							</Box>

							<Typography
								variant="overline"
								sx={{
									color: "#737373",
									letterSpacing: "2px",
									fontWeight: 600,
								}}
							>
								ACCOUNT SETTINGS
							</Typography>
						</Stack>

						<Typography
							variant="h3"
							sx={{
								fontSize: { xs: "2rem", md: "2.75rem" },
								fontWeight: 750,
								letterSpacing: "-1.2px",
								color: "#111111",
							}}
						>
							Update Profile
						</Typography>

						<Typography
							sx={{
								mt: 1,
								color: "#737373",
								lineHeight: 1.7,
							}}
						>
							Manage your personal information and the content displayed on your
							profile.
						</Typography>

						<Box
							sx={{
								width: 56,
								height: 3,
								bgcolor: "#111111",
								mt: 2,
							}}
						/>
					</Box>

					{error && (
						<Alert
							severity="error"
							onClose={() => setError("")}
							sx={{ borderRadius: 2 }}
						>
							{error}
						</Alert>
					)}

					{success && (
						<Alert
							severity="success"
							onClose={() => setSuccess("")}
							sx={{ borderRadius: 2 }}
						>
							{success}
						</Alert>
					)}

					<Paper
						component="form"
						onSubmit={handleSubmit}
						elevation={0}
						sx={cardStyles}
					>
						<Stack spacing={3}>
							<Box>
								<Typography
									variant="h6"
									sx={{
										color: "#111111",
										fontWeight: 700,
									}}
								>
									Personal Information
								</Typography>

								<Typography variant="body2" sx={{ mt: 0.5, color: "#737373" }}>
									Update your name, username, and email.
								</Typography>
							</Box>

							<Grid container spacing={2.5}>
								<Grid item xs={12}>
									<TextField
										fullWidth
										required
										label="Name"
										name="name"
										value={user.name}
										onChange={handleChange}
										inputProps={{ maxLength: 25 }}
										sx={fieldStyles}
									/>
								</Grid>

								<Grid item xs={12}>
									<TextField
										fullWidth
										required
										label="Username"
										name="username"
										value={user.username}
										onChange={handleChange}
										inputProps={{ maxLength: 25 }}
										sx={fieldStyles}
									/>
								</Grid>

								<Grid item xs={12}>
									<TextField
										fullWidth
										required
										type="email"
										label="Email"
										name="email"
										value={user.email}
										onChange={handleChange}
										inputProps={{ maxLength: 40 }}
										sx={fieldStyles}
									/>
								</Grid>
							</Grid>

							<Box
								sx={{
									borderTop: "1px solid #E5E5E5",
									pt: 3,
								}}
							>
								<Typography
									variant="h6"
									sx={{
										color: "#111111",
										fontWeight: 700,
									}}
								>
									About Me
								</Typography>

								<Typography
									variant="body2"
									sx={{
										mt: 0.5,
										mb: 2,
										color: "#737373",
									}}
								>
									Write and format the content visitors see on your About Me
									page.
								</Typography>

								<Box
									className="editor-shell"
									sx={{
										"& .ql-toolbar.ql-snow": {
											borderColor: "#E5E5E5",
											borderTopLeftRadius: 8,
											borderTopRightRadius: 8,
											bgcolor: "#FAFAFA",
										},
										"& .ql-container.ql-snow": {
											borderColor: "#E5E5E5",
											borderBottomLeftRadius: 8,
											borderBottomRightRadius: 8,
											fontSize: "1rem",
										},
										"& .ql-editor": {
											minHeight: 220,
											lineHeight: 1.8,
											color: "#262626",
										},
									}}
								>
									<ReactQuill
										className="quill-editor"
										value={user.about}
										onChange={(value) => {
											setUser((prev) => ({
												...prev,
												about: value,
											}));

											setSuccess("");
											setError("");
										}}
										theme="snow"
										modules={{
											toolbar: toolbarOptions,
										}}
									/>
								</Box>
							</Box>

							<Box
								sx={{
									borderTop: "1px solid #E5E5E5",
									pt: 3,
								}}
							>
								<Button
									type="submit"
									fullWidth
									variant="contained"
									startIcon={!isSaving ? <SaveOutlinedIcon /> : null}
									disabled={isSaving}
									sx={{
										py: 1.4,
										borderRadius: 2,
										bgcolor: "#111111",
										color: "#FFFFFF",
										textTransform: "none",
										fontWeight: 600,
										fontSize: "1rem",
										boxShadow: "none",
										"&:hover": {
											bgcolor: "#333333",
											boxShadow: "none",
										},
										"&.Mui-disabled": {
											bgcolor: "#737373",
											color: "#FFFFFF",
										},
									}}
								>
									{isSaving ? <CircularIndeterminate /> : "Save Changes"}
								</Button>

								<Typography
									variant="caption"
									sx={{
										display: "block",
										mt: 1.5,
										textAlign: "center",
										color: "#737373",
									}}
								>
									Your changes will be saved once submitted
								</Typography>
							</Box>
						</Stack>
					</Paper>

					<Typography
						variant="caption"
						sx={{
							textAlign: "center",
							color: "#737373",
							letterSpacing: "0.5px",
						}}
					></Typography>
				</Stack>
			</Container>
		</Box>
	);
};

export default UserUpdate;
