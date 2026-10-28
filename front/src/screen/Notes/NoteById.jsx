import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

// MUI
import {
	Box,
	Typography,
	Container,
	Button,
	Tooltip,
	IconButton,
	Paper,
	Divider,
	Alert,
} from "@mui/material";

// Icons
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";

// Dependencies
import axios from "axios";
import DOMPurify from "dompurify";

// Components
import CopyLink from "../../components/CopyLink";
import Meta from "../../components/Meta";
import CircularIndeterminate from "../../components/Spinner";

export default function Note() {
	const [note, setNote] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [isAdmin, setIsAdmin] = useState(false);
	const [errorMsg, setErrorMsg] = useState("");

	const { id } = useParams();
	const navigate = useNavigate();

	useEffect(() => {
		const fetchNote = async () => {
			setIsLoading(true);
			setErrorMsg("");

			try {
				const response = await axios.get(`/api/note/${id}`);
				setNote(response.data.data);
			} catch (err) {
				console.error("Failed to fetch note:", err);
				setErrorMsg(
					err.response?.data?.error ||
						"Unable to load this note. Please try again.",
				);
			} finally {
				setIsLoading(false);
			}
		};

		const adminStatus = JSON.parse(localStorage.getItem("isAdmin") || "false");

		setIsAdmin(adminStatus);
		fetchNote();
	}, [id]);

	const goBack = () => {
		navigate("/myblog");
	};

	const sanitizedHTML = DOMPurify.sanitize(note?.description || "");

	const formattedDate = note?.createdAt
		? new Date(note.createdAt).toLocaleDateString("en-US", {
				year: "numeric",
				month: "long",
				day: "numeric",
			})
		: null;

	return (
		<>
			<Meta title={note?.title || "Note"} description={note?.about || ""} />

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
						onClick={goBack}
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
						Back to Notes
					</Button>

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
							<Typography sx={{ color: "#737373" }}>Loading note...</Typography>
						</Box>
					) : errorMsg ? (
						<Alert
							severity="error"
							sx={{
								bgcolor: "#FFFFFF",
								color: "#111111",
								border: "1px solid #E5E5E5",
							}}
						>
							{errorMsg}
						</Alert>
					) : !note ? (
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
							<Typography variant="h5" sx={{ color: "#111111", mb: 1 }}>
								Note not found
							</Typography>
							<Typography sx={{ color: "#737373", mb: 3 }}>
								This note may have been removed or is no longer available.
							</Typography>
							<Button
								variant="contained"
								onClick={goBack}
								sx={{
									bgcolor: "#111111",
									color: "#FFFFFF",
									textTransform: "none",
									"&:hover": { bgcolor: "#333333" },
								}}
							>
								Return to Notes
							</Button>
						</Paper>
					) : (
						<Paper
							elevation={0}
							sx={{
								bgcolor: "#FFFFFF",
								border: "1px solid #E5E5E5",
								borderRadius: 3,
								overflow: "hidden",
							}}
						>
							{/* Note heading */}
							<Box sx={{ p: { xs: 3, md: 5 }, pb: 3 }}>
								<Box
									sx={{
										display: "flex",
										alignItems: "center",
										gap: 1.5,
										mb: 2.5,
									}}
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
										<ArticleOutlinedIcon />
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
								</Box>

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
									{note.title}
								</Typography>

								{note.about && (
									<Typography
										sx={{
											mt: 2,
											color: "#737373",
											fontSize: "1.05rem",
											lineHeight: 1.8,
											whiteSpace: "pre-wrap",
										}}
									>
										{note.about}
									</Typography>
								)}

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

							{/* Note body */}
							<Box
								sx={{
									p: { xs: 3, md: 5 },
									color: "#262626",
									fontSize: "1rem",
									lineHeight: 1.9,
									overflowWrap: "anywhere",
									"& .content-preview p": {
										mb: 2,
									},
									"& .content-preview h1, & .content-preview h2, & .content-preview h3":
										{
											color: "#111111",
											lineHeight: 1.35,
											mt: 3,
											mb: 1.5,
										},
									"& .content-preview a": {
										color: "#111111",
										textDecorationColor: "#737373",
										textUnderlineOffset: "3px",
									},
									"& .content-preview blockquote": {
										borderLeft: "3px solid #111111",
										ml: 0,
										pl: 2,
										color: "#737373",
									},
									"& .content-preview pre": {
										overflowX: "auto",
										p: 2,
										bgcolor: "#F7F7F5",
										border: "1px solid #E5E5E5",
										borderRadius: 2,
									},
									"& .content-preview img": {
										maxWidth: "100%",
										height: "auto",
										borderRadius: 2,
									},
								}}
							>
								<Box
									className="content-preview"
									dangerouslySetInnerHTML={{ __html: sanitizedHTML }}
								/>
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
									{formattedDate ? `Posted on ${formattedDate}` : "Note"}
								</Typography>

								<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
									{isAdmin && (
										<Tooltip title="Edit note">
											<IconButton
												aria-label="Edit note"
												onClick={() => navigate(`/note/update/${note._id}`)}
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
