import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

// MUI
import {
	Box,
	Button,
	Container,
	TextField,
	Paper,
	Typography,
	Stack,
	Divider,
	Alert,
} from "@mui/material";

// Icons
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";

// Dependencies
import axios from "axios";

// Components
import CircularIndeterminate from "../../components/Spinner";

export default function UpdateForm() {
	const navigate = useNavigate();
	const { id } = useParams();

	const [isLoading, setIsLoading] = useState(false);
	const [isFetching, setIsFetching] = useState(true);
	const [post, setPost] = useState({
		id: "",
		title: "",
		description: "",
		image: [],
		repo: "",
		link: "",
		tech: "",
	});

	const [newImage, setNewImage] = useState(null);
	const [errorMsg, setErrorMsg] = useState("");
	const [imageError, setImageError] = useState("");

	useEffect(() => {
		const fetchPost = async () => {
			setIsFetching(true);
			setErrorMsg("");

			try {
				const { data } = await axios.get(`/api/post/${id}`);
				const fetchedPost = data.post;

				if (!fetchedPost) {
					setErrorMsg("This project could not be found.");
					return;
				}

				setPost({
					id: fetchedPost._id,
					title: fetchedPost.title || "",
					description: fetchedPost.description || "",
					image: fetchedPost.image || [],
					repo: fetchedPost.repo || "",
					link: fetchedPost.link || "",
					tech: fetchedPost.tech || "",
				});
			} catch (error) {
				console.error("Failed to fetch project:", error);
				setErrorMsg(
					error.response?.data?.message ||
						"Unable to load this project. Please try again.",
				);
			} finally {
				setIsFetching(false);
			}
		};

		fetchPost();
	}, [id]);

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
			setImageError("Please select a valid image file.");
			setNewImage(null);
			e.target.value = "";
			return;
		}

		setImageError("");
		setNewImage(file);
	};

	const handleGoBack = () => {
		navigate(-1);
	};

	const handleAdminPanel = () => {
		navigate("/adminpanel");
	};

	const submitUpdate = async (e) => {
		e.preventDefault();
		setErrorMsg("");

		// if (!post.title.trim()) {
		// 	setErrorMsg("Project title is required.");
		// 	return;
		// }

		// if (!post.description.trim()) {
		// 	setErrorMsg("Project description is required.");
		// 	return;
		// }

		if (!post.title.trim() || !post.description.trim() || !post.link.trim()){
			toast.error('Please, fill up all fields')
			return
		}

		setIsLoading(true);

		try {
			const formData = new FormData();

			formData.append("title", post.title.trim());
			formData.append("description", post.description.trim());
			formData.append("repo", post.repo.trim());
			formData.append("link", post.link.trim());
			formData.append("tech", post.tech.trim());

			// Only upload an image when a replacement was selected.
			if (newImage) {
				formData.append("image", newImage);
			}

			await axios.put(`/api/post/${id}`, formData);

			// sessionStorage.setItem(
			// 	"notification",
			// 	response.data?.message || "Project updated successfully.",
			// );

			navigate(`/post/${id}`);
			toast.success("Project updated successfully");
		} catch (error) {
			console.error("Failed to update project:", error);
			toast.error("Something went wrong")

			// setErrorMsg(
			// 	error.response?.data?.message ||
			// 		error.response?.data?.error ||
			// 		"Something went wrong while updating the project.",
			// );
		} finally {
			setIsLoading(false);
		}
	};

	const currentImage = Array.isArray(post.image)
		? post.image[0]?.url
		: typeof post.image === "string"
			? post.image
			: null;

	if (isFetching) {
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
				<Typography sx={{ color: "#737373" }}>Loading project...</Typography>
			</Box>
		);
	}

	if (errorMsg && !post.id) {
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
							bgcolor: "#FFFFFF",
							border: "1px solid #E5E5E5",
							borderRadius: 3,
							textAlign: "center",
						}}
					>
						<Typography
							variant="h5"
							sx={{ color: "#111111", fontWeight: 700, mb: 2 }}
						>
							Unable to open project
						</Typography>

						<Typography sx={{ color: "#737373", mb: 3 }}>{errorMsg}</Typography>

						<Button
							onClick={handleAdminPanel}
							variant="contained"
							sx={{
								bgcolor: "#111111",
								textTransform: "none",
								"&:hover": { bgcolor: "#333333" },
							}}
						>
							Admin Panel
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
					Go Back
				</Button>

				<Paper
					component="form"
					onSubmit={submitUpdate}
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
								<EditOutlinedIcon />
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
							Update Project
						</Typography>

						<Typography
							sx={{
								mt: 1,
								maxWidth: 600,
								color: "#737373",
								lineHeight: 1.8,
							}}
						>
							Edit your project details, update its image, and keep your
							portfolio current.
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

					<Stack spacing={3} sx={{ p: { xs: 3, md: 5 } }}>
						{errorMsg && (
							<Alert severity="error" onClose={() => setErrorMsg("")}>
								{errorMsg}
							</Alert>
						)}

						{/* Current image */}
						{currentImage && (
							<Box>
								<Typography sx={{ color: "#111111", fontWeight: 600, mb: 1.5 }}>
									Current project image
								</Typography>

								<Box
									sx={{
										p: 2,
										bgcolor: "#F7F7F5",
										border: "1px solid #E5E5E5",
										borderRadius: 2,
									}}
								>
									<Box
										component="img"
										src={currentImage}
										alt={post.title}
										sx={{
											display: "block",
											width: "100%",
											maxHeight: "45vh",
											objectFit: "contain",
										}}
									/>
								</Box>
							</Box>
						)}

						{/* Image upload */}
						<Box>
							<Typography sx={{ color: "#111111", fontWeight: 600, mb: 1.5 }}>
								Replace image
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
								Choose new image
								<input
									type="file"
									hidden
									accept="image/*"
									onChange={handleFileUpload}
								/>
							</Button>

							<Typography
								variant="body2"
								sx={{
									mt: 1.5,
									color: "#737373",
									overflowWrap: "anywhere",
								}}
							>
								{newImage
									? `Selected: ${newImage.name}`
									: "No replacement selected. The current image will be kept."}
							</Typography>

							{imageError && (
								<Alert severity="error" sx={{ mt: 1.5 }}>
									{imageError}
								</Alert>
							)}
						</Box>

						<TextField
							label="Project title"
							name="title"
							value={post.title}
							onChange={handleChange}
							required
							fullWidth
							disabled={isLoading}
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
							label="Project description"
							name="description"
							value={post.description}
							onChange={handleChange}
							required
							fullWidth
							multiline
							minRows={5}
							disabled={isLoading}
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

						<Divider sx={{ borderColor: "#E5E5E5" }} />

						<Stack
							direction={{ xs: "column-reverse", sm: "row" }}
							spacing={1.5}
							justifyContent="space-between"
						>
							<Button
								onClick={handleAdminPanel}
								startIcon={<CodeOutlinedIcon />}
								disabled={isLoading}
								sx={{
									minHeight: 48,
									color: "#111111",
									textTransform: "none",
									"&:hover": { bgcolor: "#F7F7F5" },
								}}
							>
								Admin Panel
							</Button>

							<Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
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
									{isLoading ? <CircularIndeterminate /> : "Save Changes"}
								</Button>
							</Stack>
						</Stack>
					</Stack>
				</Paper>
			</Container>
		</Box>
	);
}
