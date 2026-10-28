import { useEffect, useState } from "react";
import axios from "axios";
import DOMPurify from "dompurify";
import { Link } from "react-router-dom";

import {
	Alert,
	Box,
	Button,
	Container,
	Paper,
	Stack,
	Typography,
	Divider,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";

const pageStyles = {
	minHeight: "100vh",
	py: { xs: 4, md: 8 },
	bgcolor: "#F7F7F5",
};

const cardStyles = {
	p: { xs: 3, sm: 4, md: 6 },
	borderRadius: 4,
	bgcolor: "#FFFFFF",
	color: "#111111",
	border: "1px solid #E5E5E5",
	boxShadow: "0 8px 32px rgba(0, 0, 0, 0.04)",

	"& a": {
		color: "#111111",
		textDecoration: "underline",
		textUnderlineOffset: "3px",
		textDecorationColor: "#A3A3A3",
		transition: "text-decoration-color 0.2s",
	},

	"& a:hover": {
		textDecorationColor: "#111111",
	},

	"& p": {
		lineHeight: 1.9,
		margin: "0 0 1.25rem",
		fontSize: { xs: "1rem", md: "1.075rem" },
		color: "#404040",
	},

	"& ul, & ol": {
		paddingLeft: "1.8rem",
		margin: "0.75rem 0 1.5rem",
		color: "#404040",
	},

	"& li": {
		marginBottom: "0.6rem",
		lineHeight: 1.8,
	},

	"& ul ul, & ol ol": {
		paddingLeft: "1.4rem",
	},

	"& h1, & h2, & h3, & h4": {
		color: "#111111",
		lineHeight: 1.35,
		fontWeight: 700,
		letterSpacing: "-0.4px",
		marginTop: "1.75rem",
		marginBottom: "1rem",
	},

	"& h1": {
		fontSize: { xs: "1.8rem", md: "2.25rem" },
	},

	"& h2": {
		fontSize: { xs: "1.5rem", md: "1.8rem" },
	},

	"& h3": {
		fontSize: "1.3rem",
	},

	"& blockquote": {
		borderLeft: "3px solid #111111",
		margin: "1.5rem 0",
		paddingLeft: "1.25rem",
		color: "#525252",
	},

	"& img": {
		maxWidth: "100%",
		height: "auto",
		borderRadius: 2,
	},

	"& pre": {
		overflowX: "auto",
		padding: 2,
		borderRadius: 2,
		bgcolor: "#F5F5F5",
		color: "#111111",
	},

	"& code": {
		overflowWrap: "anywhere",
	},

	"& hr": {
		border: 0,
		borderTop: "1px solid #E5E5E5",
		margin: "2rem 0",
	},
};

export default function AboutMe() {
	const [user, setUser] = useState({ about: "" });
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const fetchAboutMe = async () => {
			try {
				setLoading(true);
				setError("");

				const res = await axios.get("/api/user/aboutme");

				setUser({
					about: res.data.user?.about ?? "",
				});
			} catch (err) {
				console.error("Failed to fetch About Me:", err);
				setError("Unable to load the About Me page. Please try again.");
			} finally {
				setLoading(false);
			}
		};

		fetchAboutMe();
	}, []);

	const sanitizedHTML = DOMPurify.sanitize(user.about);

	return (
		<Box sx={pageStyles}>
			<Container maxWidth="md">
				<Stack spacing={4}>
					{/* Back navigation */}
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
								transition: "background-color 0.2s, border-color 0.2s",

								"&:hover": {
									bgcolor: "#111111",
									color: "#FFFFFF",
									borderColor: "#111111",
								},
							}}
						>
							Go Back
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
								A LITTLE ABOUT ME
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
							About Me
						</Typography>

						<Typography
							sx={{
								mt: 1,
								maxWidth: 650,
								color: "#737373",
								lineHeight: 1.8,
							}}
						>
							A brief introduction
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

					{/* About content */}
					<Paper elevation={0} sx={cardStyles}>
						{loading ? (
							<Typography role="status" sx={{ color: "#737373" }}>
								Loading About Me...
							</Typography>
						) : error ? (
							<Alert severity="error" sx={{ borderRadius: 2 }}>
								{error}
							</Alert>
						) : user.about ? (
							<Box
								sx={cardStyles}
								dangerouslySetInnerHTML={{
									__html: sanitizedHTML,
								}}
							/>
						) : (
							<Typography sx={{ color: "#737373" }}>
								No About Me content is available yet.
							</Typography>
						)}
					</Paper>

					{/* Footer detail */}
					{!loading && !error && (
						<Typography
							variant="caption"
							sx={{
								textAlign: "center",
								color: "#737373",
								letterSpacing: "0.5px",
							}}
						></Typography>
					)}
				</Stack>
			</Container>
		</Box>
	);
}
