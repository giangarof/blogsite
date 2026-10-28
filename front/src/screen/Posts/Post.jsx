import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

// MUI
import {
	Box,
	Button,
	Container,
	Typography,
	Paper,
	Stack,
	Chip,
	Divider,
	Alert,
	IconButton,
	Tooltip,
} from "@mui/material";

// Icons
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";

// Dependencies
import axios from "axios";

// Components
import CopyLink from "../../components/CopyLink";
import CircularIndeterminate from "../../components/Spinner";
import Meta from "../../components/Meta";

export default function PostDetail() {
	const [post, setPost] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [isAdmin, setIsAdmin] = useState(false);
	const [errorMsg, setErrorMsg] = useState("");

	const { id } = useParams();
	const navigate = useNavigate();

	useEffect(() => {
		const fetchPost = async () => {
			setIsLoading(true);
			setErrorMsg("");
			setPost(null);

			try {
				const { data } = await axios.get(`/api/post/${id}`);
				setPost(data.post);
			} catch (err) {
				console.error("Failed to fetch post:", err);

				setErrorMsg(
					err.response?.data?.message ||
						"Unable to load this project. It may have been removed or is no longer available.",
				);
			} finally {
				setIsLoading(false);
			}
		};

		try {
			const profile = JSON.parse(localStorage.getItem("profile") || "null");
			setIsAdmin(profile?.isAdmin === true);
		} catch {
			setIsAdmin(false);
		}

		fetchPost();
	}, [id]);

	const handleGoBack = () => {
		navigate(-1);
	};

	const handleUpdatePost = () => {
		navigate(`/post/update/${id}`);
	};

	const technologies = post?.tech
		? post.tech
				.split(",")
				.map((item) => item.trim())
				.filter(Boolean)
		: [];

	return (
		<>
			<Meta
				title={post?.title || "Project"}
				description={post?.description || ""}
			/>

			<Box
				sx={{
					minHeight: "100vh",
					bgcolor: "#F7F7F5",
					py: { xs: 3, md: 5 },
				}}
			>
				<Container maxWidth="md">
					{/* Back navigation */}
					<Button
						onClick={handleGoBack}
						startIcon={<ArrowBackOutlinedIcon />}
						sx={{
							mb: 3,
							color: "#111111",
							textTransform: "none",
							fontWeight: 600,
							"&:hover": {
								bgcolor: "#EAEAE7",
							},
						}}
					>
						Go Back
					</Button>

					{/* Loading */}
					{isLoading ? (
						<Box
							sx={{
								minHeight: "40vh",
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								justifyContent: "center",
								gap: 2,
							}}
						>
							<CircularIndeterminate />
							<Typography sx={{ color: "#737373" }}>
								Loading project...
							</Typography>
						</Box>
					) : errorMsg || !post ? (
						/* Error / not found */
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
							<Box
								sx={{
									width: 56,
									height: 56,
									display: "grid",
									placeItems: "center",
									mx: "auto",
									mb: 2,
									bgcolor: "#111111",
									color: "#FFFFFF",
									borderRadius: 2.5,
								}}
							>
								<FolderOutlinedIcon />
							</Box>

							<Typography
								variant="h5"
								sx={{ fontWeight: 700, color: "#111111", mb: 1 }}
							>
								Project not found
							</Typography>

							<Typography sx={{ color: "#737373", mb: 3 }}>
								{errorMsg || "The project you're looking for doesn't exist."}
							</Typography>

							<Button
								variant="contained"
								onClick={handleGoBack}
								sx={{
									bgcolor: "#111111",
									color: "#FFFFFF",
									textTransform: "none",
									"&:hover": { bgcolor: "#333333" },
								}}
							>
								Go Back
							</Button>
						</Paper>
					) : (
						/* Project content */
						<Paper
							elevation={0}
							sx={{
								bgcolor: "#FFFFFF",
								border: "1px solid #E5E5E5",
								borderRadius: 3,
								overflow: "hidden",
							}}
						>
							{/* Project image */}
							{post.image?.[0]?.url && (
								<Box
									sx={{
										bgcolor: "#F0F0ED",
										borderBottom: "1px solid #E5E5E5",
										p: { xs: 1, sm: 2 },
									}}
								>
									<Box
										component="img"
										src={post.image[0].url}
										alt={post.title}
										sx={{
											display: "block",
											width: "100%",
											maxHeight: "70vh",
											objectFit: "contain",
											borderRadius: 2,
										}}
									/>
								</Box>
							)}

							{/* Project heading */}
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
											flexShrink: 0,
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
										PROJECT SHOWCASE
									</Typography>
								</Stack>

								<Typography
									variant="h3"
									sx={{
										fontSize: { xs: "2rem", md: "2.75rem" },
										fontWeight: 750,
										letterSpacing: "-1.2px",
										lineHeight: 1.2,
										color: "#111111",
										overflowWrap: "anywhere",
									}}
								>
									{post.title}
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

							{/* Project description and technologies */}
							<Box
								sx={{
									p: { xs: 3, md: 5 },
									display: "flex",
									flexDirection: "column",
									gap: 3,
								}}
							>
								<Box>
									<Typography
										variant="h6"
										sx={{
											color: "#111111",
											fontWeight: 700,
											mb: 1.5,
										}}
									>
										About this project
									</Typography>

									<Typography
										sx={{
											color: "#525252",
											lineHeight: 1.9,
											whiteSpace: "pre-wrap",
											overflowWrap: "anywhere",
										}}
									>
										{post.description}
									</Typography>
								</Box>

								{technologies.length > 0 && (
									<Box>
										<Typography
											variant="h6"
											sx={{
												color: "#111111",
												fontWeight: 700,
												mb: 1.5,
											}}
										>
											Technologies
										</Typography>

										<Stack
											direction="row"
											spacing={1}
											useFlexGap
											flexWrap="wrap"
										>
											{technologies.map((techItem, index) => (
												<Chip
													key={`${techItem}-${index}`}
													label={techItem}
													size="small"
													sx={{
														bgcolor: "#F7F7F5",
														color: "#262626",
														border: "1px solid #E5E5E5",
														fontWeight: 500,
														borderRadius: 1.5,
													}}
												/>
											))}
										</Stack>
									</Box>
								)}

								{/* Project links */}
								{(post.repo || post.link) && (
									<Box>
										<Typography
											variant="h6"
											sx={{
												color: "#111111",
												fontWeight: 700,
												mb: 1.5,
											}}
										>
											Explore the project
										</Typography>

										<Stack
											direction={{ xs: "column", sm: "row" }}
											spacing={1.5}
										>
											{post.repo && (
												<Button
													component="a"
													href={post.repo}
													target="_blank"
													rel="noopener noreferrer"
													variant="outlined"
													startIcon={<CodeOutlinedIcon />}
													sx={{
														color: "#111111",
														borderColor: "#D4D4D4",
														textTransform: "none",
														fontWeight: 600,
														px: 2.5,
														py: 1.1,
														"&:hover": {
															borderColor: "#111111",
															bgcolor: "#F7F7F5",
														},
													}}
												>
													GitHub Repository
												</Button>
											)}

											{post.link && (
												<Button
													component="a"
													href={post.link}
													target="_blank"
													rel="noopener noreferrer"
													variant="contained"
													endIcon={<OpenInNewOutlinedIcon />}
													sx={{
														bgcolor: "#111111",
														color: "#FFFFFF",
														textTransform: "none",
														fontWeight: 600,
														px: 2.5,
														py: 1.1,
														"&:hover": {
															bgcolor: "#333333",
														},
													}}
												>
													Live Project
												</Button>
											)}
										</Stack>
									</Box>
								)}
							</Box>

							<Divider sx={{ borderColor: "#E5E5E5" }} />

							{/* Footer actions */}
							<Box
								sx={{
									p: { xs: 2, md: 3 },
									display: "flex",
									flexWrap: "wrap",
									justifyContent: "space-between",
									alignItems: "center",
									gap: 2,
									bgcolor: "#FCFCFB",
								}}
							>
								<Typography variant="body2" sx={{ color: "#737373" }}>
									Project details
								</Typography>

								<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
									{isAdmin && (
										<Tooltip title="Edit project">
											<IconButton
												aria-label="Edit project"
												onClick={handleUpdatePost}
												sx={{
													color: "#111111",
													border: "1px solid #E5E5E5",
													borderRadius: 2,
													"&:hover": {
														bgcolor: "#F0F0ED",
													},
												}}
											>
												<EditOutlinedIcon />
											</IconButton>
										</Tooltip>
									)}

									<CopyLink />
								</Box>
							</Box>
						</Paper>
					)}
				</Container>
			</Box>
		</>
	);
}
