import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

// MUI
import {
	Stack,
	Container,
	Box,
	Card,
	CardContent,
	Button,
	Typography,
	Tooltip,
	Divider,
} from "@mui/material";

import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import NotesIcon from "@mui/icons-material/Notes";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import NotesOutlinedIcon from "@mui/icons-material/NotesOutlined";

// Components
import CircularIndeterminate from "../../components/Spinner";
import Meta from "../../components/Meta";

export default function Now() {
	const [isLoading, setIsLoading] = useState(true);
	const [data, setData] = useState([]);
	const [error, setError] = useState("");

	useEffect(() => {
		const controller = new AbortController();

		const fetchNotes = async () => {
			setIsLoading(true);
			setError("");

			try {
				const res = await axios.get("/api/note/", {
					signal: controller.signal,
				});

				setData(Array.isArray(res.data) ? res.data : []);
			} catch (error) {
				if (error.name !== "CanceledError") {
					console.error("Error fetching notes:", error);
					setError("Unable to load notes. Please try again.");
				}
			} finally {
				if (!controller.signal.aborted) {
					setIsLoading(false);
				}
			}
		};

		fetchNotes();

		return () => controller.abort();
	}, []);

	const formatDate = (date) => {
		if (!date) return "Date unavailable";

		const parsedDate = new Date(date);

		if (Number.isNaN(parsedDate.getTime())) {
			return "Date unavailable";
		}

		return parsedDate.toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric",
		});
	};

	const notes = [...data].reverse();

	const pageStyles = {
		minHeight: "100vh",
		backgroundColor: "#F7F7F5",
		color: "#111111",
		py: { xs: 4, md: 6 },
	};

	const cardStyles = {
		display: "flex",
		flexDirection: "column",
		justifyContent: "space-between",
		p: 3,
		height: "100%",
		backgroundColor: "#FFFFFF",
		border: "1px solid #E5E5E5",
		borderRadius: 2,
		boxShadow: "0 4px 18px rgba(0, 0, 0, 0.035)",
		transition: "transform 0.2s ease, box-shadow 0.2s ease",
		"&:hover": {
			transform: "translateY(-4px)",
			boxShadow: "0 10px 28px rgba(0, 0, 0, 0.08)",
		},
	};

	const gridStyles = {
		display: "grid",
		gridTemplateColumns: {
			xs: "1fr",
			md: "repeat(2, minmax(0, 1fr))",
		},
		gap: 3,
	};

	return (
		<>
			<Meta
				title="Now | My Blog"
				description="Notes, thoughts, and ideas from my blog."
			/>

			<Box sx={pageStyles}>
				<Container maxWidth="lg">
					{/* Header */}
					<Box sx={{ mb: 5 }}>
						<Button
							component={Link}
							to="/"
							startIcon={<ArrowBackIcon />}
							sx={{
								mb: 4,
								color: "#111111",
								border: "1px solid #D6D6D6",
								borderRadius: 1,
								px: 2,
								py: 1,
								textTransform: "none",
								"&:hover": {
									backgroundColor: "#EEEEEC",
									borderColor: "#111111",
								},
							}}
						>
							Go back
						</Button>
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
									<NotesOutlinedIcon />
								</Box>

								<Typography
									variant="overline"
									sx={{
										color: "#737373",
										letterSpacing: "2px",
										fontWeight: 600,
									}}
								>
									MY WRITING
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
								Notes
							</Typography>

							<Typography
								sx={{
									mt: 1,
									maxWidth: 650,
									color: "#737373",
									lineHeight: 1.8,
								}}
							>
								A collection of notes, thoughts, and ideas about technology.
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

						

						<Divider sx={{ mt: 4, borderColor: "#E5E5E5" }} />
					</Box>

					{/* Loading state */}
					{isLoading ? (
						<Box
							sx={{
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								justifyContent: "center",
								py: 10,
								gap: 2,
							}}
						>
							<CircularIndeterminate />
							<Typography sx={{ color: "#737373" }}>
								Loading notes...
							</Typography>
						</Box>
					) : error ? (
						/* Error state */
						<Box
							sx={{
								textAlign: "center",
								py: 8,
								px: 3,
								backgroundColor: "#FFFFFF",
								border: "1px solid #E5E5E5",
								borderRadius: 2,
							}}
						>
							<Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
								Something went wrong
							</Typography>

							<Typography sx={{ color: "#737373" }}>{error}</Typography>
						</Box>
					) : notes.length === 0 ? (
						/* Empty state */
						<Box
							sx={{
								textAlign: "center",
								py: 10,
								px: 3,
								backgroundColor: "#FFFFFF",
								border: "1px solid #E5E5E5",
								borderRadius: 2,
							}}
						>
							<NotesIcon
								sx={{
									fontSize: 42,
									color: "#737373",
									mb: 2,
								}}
							/>

							<Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
								No notes yet
							</Typography>

							<Typography sx={{ color: "#737373" }}>
								Check back later for new notes and updates.
							</Typography>
						</Box>
					) : (
						/* Notes grid */
						<Box sx={gridStyles}>
							{notes.map((note) => (
								<Card key={note._id} sx={cardStyles} variant="outlined">
									<CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
										<Typography
											variant="h5"
											sx={{
												fontWeight: 700,
												fontSize: "1.25rem",
												letterSpacing: "-0.02em",
												mb: 1.5,
												color: "#111111",
											}}
										>
											{note.title}
										</Typography>

										<Typography
											variant="body2"
											sx={{
												color: "#737373",
												lineHeight: 1.8,
												display: "-webkit-box",
												WebkitLineClamp: 3,
												WebkitBoxOrient: "vertical",
												overflow: "hidden",
												overflowWrap: "anywhere",
											}}
										>
											{note.about || "No description available."}
										</Typography>
									</CardContent>

									<Divider
										sx={{
											my: 2.5,
											borderColor: "#EEEEEE",
										}}
									/>

									<Box
										sx={{
											display: "flex",
											justifyContent: "space-between",
											alignItems: "center",
											flexWrap: "wrap",
											gap: 2,
										}}
									>
										<Tooltip title="Read note">
											<Button
												component={Link}
												to={`/note/${note._id}`}
												variant="contained"
												startIcon={<AutoStoriesIcon />}
												sx={{
													backgroundColor: "#111111",
													color: "#FFFFFF",
													textTransform: "none",
													px: 2,
													"&:hover": {
														backgroundColor: "#333333",
													},
												}}
											>
												Read note
											</Button>
										</Tooltip>

										<Typography variant="caption" sx={{ color: "#737373" }}>
											{formatDate(note.createdAt)}
										</Typography>
									</Box>
								</Card>
							))}
						</Box>
					)}
				</Container>
			</Box>
		</>
	);
}
