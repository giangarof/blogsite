// React
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

// Dependencies
import axios from "axios";

// MUI
import {
	Alert,
	Box,
	Button,
	Card,
	CardContent,
	CardMedia,
	Chip,
	Container,
	Divider,
	Stack,
	Typography,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import FolderOpenOutlinedIcon from "@mui/icons-material/FolderOpenOutlined";

// Components
import SearchBox from "../../components/SearchBox";
import CircularIndeterminate from "../../components/Spinner";
import Meta from "../../components/Meta";

const pageStyles = {
	minHeight: "100vh",
	py: { xs: 4, md: 8 },
	bgcolor: "#F7F7F5",
};

const cardStyles = {
	height: "100%",
	display: "flex",
	flexDirection: "column",
	overflow: "hidden",
	borderRadius: 3,
	bgcolor: "#FFFFFF",
	border: "1px solid #E5E5E5",
	boxShadow: "0 4px 20px rgba(0, 0, 0, 0.03)",
	transition: "transform 0.25s ease, box-shadow 0.25s ease",
	"&:hover": {
		transform: "translateY(-4px)",
		boxShadow: "0 12px 30px rgba(0, 0, 0, 0.08)",
	},
};

const Projects = () => {
	const { keyword } = useParams();

	const [loading, setLoading] = useState(true);
	const [posts, setPosts] = useState([]);
	const [error, setError] = useState("");

	useEffect(() => {
		let cancelled = false;

		const fetchPosts = async () => {
			setLoading(true);
			setError("");

			try {
				const { data } = await axios.get("/api/post", {
					params: { keyword },
				});

				if (!cancelled) {
					setPosts(Array.isArray(data) ? data : []);
				}
			} catch (err) {
				console.error("Failed to fetch projects:", err);

				if (!cancelled) {
					setError(
						err.response?.data?.message ||
							"Unable to load projects. Please try again.",
					);
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		fetchPosts();

		return () => {
			cancelled = true;
		};
	}, [keyword]);

	const projects = [...posts].reverse();

	// Render the appropriate content without nested ternaries.
	let content;

	if (loading) {
		content = (
			<Box
				sx={{
					py: 8,
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					gap: 2,
				}}
			>
				<CircularIndeterminate size={50} />

				<Typography sx={{ color: "#737373" }}>Loading projects...</Typography>
			</Box>
		);
	} else if (error) {
		content = (
			<Alert severity="error" sx={{ borderRadius: 2 }}>
				{error}
			</Alert>
		);
	} else {
		content = (
			<>
				{/* Project count */}
				<Stack
					direction="row"
					justifyContent="space-between"
					alignItems="center"
				>
					<Typography
						variant="h6"
						sx={{
							color: "#111111",
							fontWeight: 700,
							letterSpacing: "-0.3px",
						}}
					>
						All Projects
					</Typography>

					<Chip
						label={`${projects.length} ${
							projects.length === 1 ? "project" : "projects"
						}`}
						size="small"
						sx={{
							bgcolor: "#111111",
							color: "#FFFFFF",
							fontWeight: 600,
							borderRadius: 1.5,
						}}
					/>
				</Stack>

				{/* Projects grid or empty state */}
				{projects.length > 0 ? (
					<Box
						sx={{
							display: "grid",
							gap: { xs: 2.5, md: 3 },
							gridTemplateColumns: {
								xs: "1fr",
								sm: "repeat(2, minmax(0, 1fr))",
							},
							alignItems: "stretch",
						}}
					>
						{projects.map((item) => {
							const technologies = item.tech
								? item.tech
										.split(",")
										.map((tech) => tech.trim())
										.filter(Boolean)
								: [];

							return (
								<Card key={item._id} sx={cardStyles}>
									{/* Project image */}
									{item.image?.[0]?.url && (
										<CardMedia
											component="img"
											image={item.image[0].url}
											alt={item.title || "Project"}
											sx={{
												height: {
													xs: 210,
													md: 240,
												},
												width: "100%",
												objectFit: "contain",
												bgcolor: "#F1F1EF",
												p: 1,
											}}
										/>
									)}

									<Divider sx={{ borderColor: "#E5E5E5" }} />

									<CardContent
										sx={{
											p: { xs: 2.5, md: 3 },
											display: "flex",
											flexDirection: "column",
											flexGrow: 1,
											gap: 1.5,
											"&:last-child": {
												pb: 3,
											},
										}}
									>
										{/* Title */}
										<Typography
											variant="h6"
											sx={{
												color: "#111111",
												fontWeight: 700,
												lineHeight: 1.4,
												letterSpacing: "-0.3px",
											}}
										>
											{item.title}
										</Typography>

										{/* Description */}
										<Typography
											variant="body2"
											sx={{
												color: "#737373",
												lineHeight: 1.8,
												display: "-webkit-box",
												WebkitLineClamp: 3,
												WebkitBoxOrient: "vertical",
												overflow: "hidden",
												minHeight: "4.8em",
											}}
										>
											{item.description}
										</Typography>

										{/* Technologies */}
										{technologies.length > 0 && (
											<Box sx={{ mt: 0.5 }}>
												<Stack
													direction="row"
													alignItems="center"
													spacing={1}
													sx={{ mb: 1.25 }}
												>
													<CodeOutlinedIcon
														sx={{
															fontSize: 17,
															color: "#737373",
														}}
													/>

													<Typography
														variant="caption"
														sx={{
															color: "#737373",
															fontWeight: 700,
															letterSpacing: "0.7px",
															textTransform: "uppercase",
														}}
													>
														Technologies
													</Typography>
												</Stack>

												<Stack
													direction="row"
													spacing={0.75}
													useFlexGap
													flexWrap="wrap"
												>
													{technologies.slice(0, 3).map((tech, index) => (
														<Chip
															key={`${tech}-${index}`}
															label={tech}
															size="small"
															variant="outlined"
															sx={{
																color: "#404040",
																borderColor: "#E0E0E0",
																borderRadius: 1.5,
																fontSize: "0.75rem",
																bgcolor: "#FFFFFF",
															}}
														/>
													))}

													{technologies.length > 3 && (
														<Chip
															label={`+${technologies.length - 3}`}
															size="small"
															sx={{
																bgcolor: "#F1F1EF",
																color: "#404040",
																borderRadius: 1.5,
																fontSize: "0.75rem",
															}}
														/>
													)}
												</Stack>
											</Box>
										)}

										{/* View project */}
										<Box sx={{ mt: "auto", pt: 1 }}>
											<Button
												component={Link}
												to={`/post/${item._id}`}
												variant="contained"
												endIcon={<AutoStoriesOutlinedIcon />}
												fullWidth
												sx={{
													py: 1.1,
													borderRadius: 2,
													bgcolor: "#111111",
													color: "#FFFFFF",
													textTransform: "none",
													fontWeight: 600,
													boxShadow: "none",
													"&:hover": {
														bgcolor: "#333333",
														boxShadow: "none",
													},
												}}
											>
												View Project
											</Button>
										</Box>
									</CardContent>
								</Card>
							);
						})}
					</Box>
				) : (
					<Box
						sx={{
							py: 8,
							px: 3,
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
								bgcolor: "#F1F1EF",
								color: "#111111",
								borderRadius: 2.5,
							}}
						>
							<FolderOpenOutlinedIcon sx={{ fontSize: 28 }} />
						</Box>

						<Typography
							variant="h6"
							sx={{
								color: "#111111",
								fontWeight: 700,
							}}
						>
							No projects found
						</Typography>

						<Typography
							sx={{
								mt: 1,
								color: "#737373",
								lineHeight: 1.7,
							}}
						>
							Try another search term, or check back later for new projects.
						</Typography>
					</Box>
				)}
			</>
		);
	}

	return (
		<Box sx={pageStyles}>
			<Meta
				title="Projects | Software Development"
				description="Explore software development projects, technologies, and articles."
			/>

			<Container maxWidth="lg">
				<Stack spacing={4}>
					{/* Back button */}
					<Box>
						<Button
							component={Link}
							to="/"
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
							Back to Home
						</Button>
					</Box>

					{/* Page heading */}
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
								SELECTED WORK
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
							Projects
						</Typography>

						<Typography
							sx={{
								mt: 1,
								maxWidth: 650,
								color: "#737373",
								lineHeight: 1.8,
							}}
						>
							A collection of software projects, and technologies I've worked
							with.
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

					{/* Search */}
					<Box
						sx={{
							p: { xs: 2, sm: 3 },
							bgcolor: "#FFFFFF",
							border: "1px solid #E5E5E5",
							borderRadius: 3,
						}}
					>
						<SearchBox />
					</Box>

					<Divider sx={{ mt: 4, borderColor: "#E5E5E5" }} />

					{/* Main content */}
					{content}
				</Stack>
			</Container>
		</Box>
	);
};

export default Projects;
