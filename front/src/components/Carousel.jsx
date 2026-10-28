import { useState, useEffect } from "react";
import {
	Box,
	Typography,
	IconButton,
	CircularProgress,
	Container,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import { Link } from "react-router-dom";
import axios from "axios";

const styles = {
	loading: {
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		gap: 2,
		py: 6,
		backgroundColor: "#000",
		color: "#fff",
	},
	title: {
		textAlign: "center",
		mb: 6,
		color: "white",
		fontWeight: 700,
		letterSpacing: 1,
	},
	viewport: {
		position: "relative",
		overflow: "hidden",
		px: { xs: 1, md: 6 },
	},
	track: {
		display: "flex",
		transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
	},
	card: {
		position: "relative",
		borderRadius: "28px",
		overflow: "hidden",
		height: 420,
		backgroundColor: "#111",
		border: "1px solid rgba(255,255,255,0.08)",
		boxShadow: "0 10px 40px rgba(0, 0, 0, 0.35)",
		transition: "box-shadow 0.4s ease, transform 0.4s ease",
		"&:hover": {
			transform: "translateY(-8px)",
			boxShadow: "0 10px 40px rgba(255,255,255,0.2)",
		},
	},
	image: {
		width: "100%",
		height: "100%",
		objectFit: "contain",
		display: "block",
	},
	overlay: {
		position: "absolute",
		inset: 0,
		background:
			"linear-gradient(to top, rgb(1,1,1), rgba(39,38,38,0.52), transparent)",
	},
	content: {
		position: "absolute",
		bottom: 0,
		left: 0,
		width: "100%",
		boxSizing: "border-box",
		p: 3,
		zIndex: 2,
	},
	projectLink: {
		color: "#90caf9",
		textDecoration: "none",
		fontWeight: 500,
		transition: "color 0.3s",
		"&:hover": {
			color: "#fff",
		},
	},
	arrow: {
		position: "absolute",
		top: "50%",
		transform: "translateY(-50%)",
		width: 52,
		height: 52,
		bgcolor: "rgba(255,255,255,0.08)",
		backdropFilter: "blur(10px)",
		color: "white",
		border: "1px solid rgba(255,255,255,0.1)",
		"&:hover": {
			bgcolor: "rgba(255,255,255,0.18)",
		},
	},
	dots: {
		display: "flex",
		justifyContent: "center",
		mt: 4,
		gap: 1,
	},
};

function ProjectCard({ post, width, isActive }) {
	const imageUrl = post.image?.[0]?.url;

	return (
		<Box
			sx={{
				minWidth: `${width}%`,
				p: 2,
				boxSizing: "border-box",
				transition: "opacity 0.5s ease",
				opacity: isActive ? 1 : 0.7,
			}}
		>
			<Box sx={styles.card}>
				<Box sx={{ position: "relative", height: "100%" }}>
					{imageUrl ? (
						<Box
							component="img"
							src={imageUrl}
							alt={post.description || "Project preview"}
							sx={styles.image}
						/>
					) : (
						<Box
							sx={{
								height: "100%",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								color: "white",
							}}
						>
							<Typography>No image available</Typography>
						</Box>
					)}

					<Box sx={styles.overlay} />

					<Box sx={styles.content}>
						<Typography
							variant="h6"
							sx={{ color: "white", fontWeight: 600, mb: 1 }}
						>
							{(post.description || "Untitled project").length > 60
								? `${post.description.slice(0, 60)}...`
								: post.description || "Untitled project"}
						</Typography>

						<Typography
							component={Link}
							to={`/post/${post._id}`}
							sx={styles.projectLink}
						>
							View Project →
						</Typography>
					</Box>
				</Box>
			</Box>
		</Box>
	);
}

export default function Carousel() {
	const [loading, setLoading] = useState(true);
	const [posts, setPosts] = useState([]);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [error, setError] = useState(false);

	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
	const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

	const visibleSlides = isMobile ? 1 : isTablet ? 2 : 3;
	const slideWidth = 100 / visibleSlides;

	// Fetch projects
	useEffect(() => {
		const controller = new AbortController();

		async function fetchPosts() {
			try {
				const response = await axios.get("/api/post/", {
					signal: controller.signal,
				});

				setPosts(response.data.slice(-6).reverse());
			} catch (err) {
				if (err.code !== "ERR_CANCELED") {
					console.error("Failed to fetch projects:", err);
					setError(true);
				}
			} finally {
				if (!controller.signal.aborted) {
					setLoading(false);
				}
			}
		}

		fetchPosts();

		return () => controller.abort();
	}, []);

	// Keep the index valid when the number of posts or visible slides changes
	useEffect(() => {
		setCurrentIndex((index) => (posts.length ? index % posts.length : 0));
	}, [posts.length, visibleSlides]);

	// Slide navigation
	const nextSlide = () => {
		if (!posts.length) return;

		setCurrentIndex((index) => (index + 1) % posts.length);
	};

	const prevSlide = () => {
		if (!posts.length) return;

		setCurrentIndex((index) => (index - 1 + posts.length) % posts.length);
	};

	// Automatically advance the carousel
	useEffect(() => {
		if (posts.length <= visibleSlides) return;

		const interval = setInterval(() => {
			setCurrentIndex((index) => (index + 1) % posts.length);
		}, 4000);

		return () => clearInterval(interval);
	}, [posts.length, visibleSlides]);

	if (loading) {
		return (
			<Box sx={styles.loading}>
				<CircularProgress />
				<Typography variant="h6">Loading Projects...</Typography>
			</Box>
		);
	}

	if (error) {
		return (
			<Container sx={{ py: 6, textAlign: "center", color: "white" }}>
				<Typography>Unable to load projects right now.</Typography>
			</Container>
		);
	}

	if (!posts.length) {
		return (
			<Container sx={{ py: 6, textAlign: "center", color: "white" }}>
				<Typography>No projects available yet.</Typography>
			</Container>
		);
	}

	// Duplicate posts to preserve the existing carousel layout.
	const slides = posts.concat(posts);

	return (
		<Container maxWidth="xl" sx={{ py: 10 }}>
			<Typography variant="h3" sx={styles.title}>
				Latest Projects
			</Typography>

			<Box sx={styles.viewport}>
				<Box
					sx={{
						...styles.track,
						transform: `translateX(-${currentIndex * slideWidth}%)`,
					}}
				>
					{slides.map((post, index) => (
						<ProjectCard
							key={`${post._id}-${index}`}
							post={post}
							width={slideWidth}
							isActive={index === currentIndex}
						/>
					))}
				</Box>

				<IconButton
					aria-label="Previous projects"
					onClick={prevSlide}
					sx={{ ...styles.arrow, left: { xs: 4, md: 16 } }}
				>
					<ArrowBackIos />
				</IconButton>

				<IconButton
					aria-label="Next projects"
					onClick={nextSlide}
					sx={{ ...styles.arrow, right: { xs: 4, md: 16 } }}
				>
					<ArrowForwardIos />
				</IconButton>

				<Box sx={styles.dots}>
					{posts.map((post, index) => (
						<Box
							key={post._id}
							component="button"
							type="button"
							aria-label={`Go to project ${index + 1}`}
							aria-current={currentIndex === index ? "true" : undefined}
							onClick={() => setCurrentIndex(index)}
							sx={{
								p: 0,
								border: 0,
								width: currentIndex === index ? 28 : 10,
								height: 10,
								borderRadius: 10,
								bgcolor:
									currentIndex === index ? "#90caf9" : "rgba(255,255,255,0.3)",
								transition: "all 0.3s ease",
								cursor: "pointer",
							}}
						/>
					))}
				</Box>
			</Box>
		</Container>
	);
}
