import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

// MUI
import {
	Box,
	TextField,
	Stack,
	Button,
	Container,
	Paper,
	Typography,
	Divider,
	Alert,
} from "@mui/material";

// Icons
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";

// Dependencies
import axios from "axios";

// Components
import CircularIndeterminate from "../../components/Spinner";

export default function NewPost() {
	const navigate = useNavigate();

	const [isLoading, setIsLoading] = useState(false);
	const [isCheckingAccess, setIsCheckingAccess] = useState(true);
	const [forbidden, setForbidden] = useState(false);
	const [errorMsg, setErrorMsg] = useState("");
	const [selectedFileName, setSelectedFileName] = useState("");

	const [post, setPost] = useState({
		title: "",
		description: "",
		image: null,
		repo: "",
		link: "",
		tech: "",
	});

	useEffect(() => {
		const verifyAccess = async () => {
			try {
				await axios.get("/api/user/loggedIn");
				setForbidden(false);
			} catch (error) {
				console.error("Access verification failed:", error);
				setForbidden(true);
			} finally {
				setIsCheckingAccess(false);
			}
		};

		verifyAccess();
	}, []);

	const handleChange = (e) => {
		const { name, value } = e.target;

		setPost((previousPost) => ({
			...previousPost,
			[name]: value,
		}));
	};

	const handleFileUpload = (e) => {
		const file = e.target.files?.[0];

		if (!file) return;

		if (!file.type.startsWith("image/")) {
			// setErrorMsg("Please select a valid image file.");
			toast.error("Please select a valid image file.")
			e.target.value = "";
			return;
		}

		// setErrorMsg("");
		setPost((previousPost) => ({
			...previousPost,
			image: file,
		}));
		setSelectedFileName(file.name);
	};

	const handleGoBack = () => {
		navigate("/projects");
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		// setErrorMsg("");

		// if (!post.title.trim()) {
		// 	setErrorMsg("Please enter a project title.");
		// 	return;
		// }

		// if (!post.description.trim()) {
		// 	setErrorMsg("Please enter a project description.");
		// 	return;
		// }

		// if (!post.image) {
		// 	setErrorMsg("Please select a project image.");
		// 	return;
		// }

		if(!post.title.trim() || !post.description.trim() || !post.image){
			toast.error('Please, fill up all fields')
			return
		}

		setIsLoading(true);

		try {
			const formData = new FormData();

			formData.append("title", post.title.trim());
			formData.append("description", post.description.trim());
			formData.append("image", post.image);
			formData.append("repo", post.repo.trim());
			formData.append("link", post.link.trim());
			formData.append("tech", post.tech.trim());

			await axios.post("/api/post/new", formData);

			// sessionStorage.setItem(
			// 	"notification",
			// 	response.data.message || "Project created successfully.",
			// );

			navigate("/projects");
			toast.success("Project added successfully");
		} catch (error) {
			console.error("Failed to create project:", error);

			// setErrorMsg(
			// 	error.response?.data?.message ||
			// 		error.response?.data?.error ||
			// 		"Something went wrong while creating your project. Please try again.",
			// );
			toast.error('Something went wrong.')
		} finally {
			setIsLoading(false);
		}
	};

	if (isCheckingAccess) {
		return (
			<Box
				sx={{
					minHeight: "60vh",
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					justifyContent: "center",
					gap: 2,
					bgcolor: "#F7F7F5",
				}}
			>
				<CircularIndeterminate />
				<Typography sx={{ color: "#737373" }}>Verifying access...</Typography>
			</Box>
		);
	}

	if (forbidden) {
		return (
			<Box
				sx={{
					minHeight: "80vh",
					display: "flex",
					alignItems: "center",
					bgcolor: "#F7F7F5",
					py: 5,
				}}
			>
				<Container maxWidth="sm">
					<Paper
						elevation={0}
						sx={{
							p: { xs: 3, md: 5 },
							textAlign: "center",
							bgcolor: "#FFFFFF",
							border: "1px solid #E5E5E5",
							borderRadius: 3,
						}}
					>
						<Typography
							variant="h5"
							sx={{ fontWeight: 700, color: "#111111", mb: 1 }}
						>
							Access restricted
						</Typography>

						<Typography sx={{ color: "#737373", mb: 3, lineHeight: 1.8 }}>
							You don't have permission to create a project. Please sign in with
							an authorized account.
						</Typography>

						<Button
							variant="contained"
							onClick={() => navigate("/projects")}
							sx={{
								bgcolor: "#111111",
								color: "#FFFFFF",
								textTransform: "none",
								"&:hover": { bgcolor: "#333333" },
							}}
						>
							Back to Projects
						</Button>
					</Paper>
				</Container>
			</Box>
		);
	}

	return (
		<Box
			sx={{
				minHeight: "100vh",
				bgcolor: "#F7F7F5",
				py: { xs: 3, md: 5 },
			}}
		>
			<Container maxWidth="md">
				<Button
					onClick={handleGoBack}
					startIcon={<ArrowBackOutlinedIcon />}
					sx={{
						mb: 3,
						color: "#111111",
						textTransform: "none",
						fontWeight: 600,
						"&:hover": { bgcolor: "#EAEAE7" },
					}}
				>
					Back to Projects
				</Button>

				<Paper
					component="form"
					onSubmit={handleSubmit}
					elevation={0}
					sx={{
						bgcolor: "#FFFFFF",
						border: "1px solid #E5E5E5",
						borderRadius: 3,
						overflow: "hidden",
					}}
				>
					{/* Header */}
					<Box sx={{ p: { xs: 3, md: 5 }, pb: 3 }}>
						<Stack
							direction="row"
							alignItems="center"
							spacing={1.5}
							sx={{ mb: 2.5 }}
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
								<CodeOutlinedIcon />
							</Box>

							<Typography
								variant="overline"
								sx={{
									color: "#737373",
									letterSpacing: "2px",
									fontWeight: 600,
								}}
							>
								CONTENT MANAGEMENT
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
							Create Project
						</Typography>

						<Typography
							sx={{
								mt: 1,
								maxWidth: 600,
								color: "#737373",
								lineHeight: 1.8,
							}}
						>
							Add a new project to your portfolio. Include its description,
							technologies, image, and links.
						</Typography>

						<Box
							sx={{
								width: 56,
								height: 3,
								bgcolor: "#111111",
								mt: 3,
							}}
						/>
					</Box>

					<Divider sx={{ borderColor: "#E5E5E5" }} />

					{/* Form fields */}
					<Stack spacing={3} sx={{ p: { xs: 3, md: 5 } }}>
						{errorMsg && (
							<Alert severity="error" onClose={() => setErrorMsg("")}>
								{errorMsg}
							</Alert>
						)}

						<TextField
							label="Project title"
							name="title"
							value={post.title}
							onChange={handleChange}
							required
							fullWidth
							disabled={isLoading}
							placeholder="e.g. Expense Tracker"
							inputProps={{ maxLength: 150 }}
						/>

						<TextField
							label="GitHub repository URL"
							name="repo"
							value={post.repo}
							onChange={handleChange}
							fullWidth
							disabled={isLoading}
							placeholder="https://github.com/username/project"
						/>

						<TextField
							label="Live project URL"
							name="link"
							value={post.link}
							onChange={handleChange}
							fullWidth
							disabled={isLoading}
							placeholder="https://example.com"
						/>

						<TextField
							label="Technologies"
							name="tech"
							value={post.tech}
							onChange={handleChange}
							fullWidth
							disabled={isLoading}
							placeholder="React, Node.js, MongoDB"
							helperText="Separate technologies with commas."
						/>

						<TextField
							label="Project description"
							name="description"
							value={post.description}
							onChange={handleChange}
							required
							fullWidth
							multiline
							minRows={5}
							disabled={isLoading}
							placeholder="Describe the project, its purpose, and the features you built..."
						/>

						{/* Image upload */}
						<Box>
							<Typography
								sx={{
									mb: 1.5,
									color: "#111111",
									fontWeight: 600,
								}}
							>
								Project image
							</Typography>

							<Button
								component="label"
								variant="outlined"
								startIcon={<AddPhotoAlternateOutlinedIcon />}
								disabled={isLoading}
								sx={{
									minHeight: 48,
									px: 2.5,
									color: "#111111",
									borderColor: "#D4D4D4",
									textTransform: "none",
									"&:hover": {
										borderColor: "#111111",
										bgcolor: "#F7F7F5",
									},
								}}
							>
								Choose image
								<input
									type="file"
									hidden
									accept="image/*"
									onChange={handleFileUpload}
								/>
							</Button>

							<Typography
								variant="body2"
								sx={{ mt: 1.5, color: "#737373", overflowWrap: "anywhere" }}
							>
								{selectedFileName || "No image selected"}
							</Typography>
						</Box>

						{/* Actions */}
						<Divider sx={{ borderColor: "#E5E5E5" }} />

						<Stack
							direction={{ xs: "column-reverse", sm: "row" }}
							spacing={1.5}
							justifyContent="flex-end"
						>
							<Button
								variant="outlined"
								onClick={handleGoBack}
								disabled={isLoading}
								sx={{
									minHeight: 48,
									px: 3,
									color: "#111111",
									borderColor: "#D4D4D4",
									textTransform: "none",
									"&:hover": {
										borderColor: "#111111",
										bgcolor: "#F7F7F5",
									},
								}}
							>
								Cancel
							</Button>

							<Button
								type="submit"
								variant="contained"
								disabled={isLoading}
								sx={{
									minHeight: 48,
									minWidth: 160,
									px: 3,
									bgcolor: "#111111",
									color: "#FFFFFF",
									fontWeight: 600,
									textTransform: "none",
									"&:hover": { bgcolor: "#333333" },
								}}
							>
								{isLoading ? <CircularIndeterminate /> : "Create Project"}
							</Button>
						</Stack>
					</Stack>
				</Paper>
			</Container>
		</Box>
	);
}
