import { Box, Tooltip, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

// Components
import Header from "../components/Header.jsx";
import Meta from "../components/Meta.jsx";
import Carousel from "../components/Carousel.jsx";
import Competencies from "../components/Competencies.jsx";

// Styles
const styles = {
	page: {
		minHeight: "100vh",
		backgroundColor: "#000",
		color: "#fff",
		fontFamily: "Roboto, sans-serif",
	},
	section: {
		py: 8,
	},
	contact: {
		color: "#fff",
		py: 6,
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
	},
	socialLinks: {
		display: "flex",
		gap: 6,
	},
	socialIcon: {
		color: "#fff",
		cursor: "pointer",
		fontSize: { xs: 40, md: 50 },
		transition: "all 0.3s ease",
		"&:hover": {
			transform: "scale(1.2)",
			color: "#90caf9",
		},
	},
	message: {
		mt: 4,
		textAlign: "center",
		maxWidth: 600,
	},
};

// Social links
const socialLinks = [
	{
		label: "GitHub",
		href: "https://github.com/giangarof",
		Icon: GitHubIcon,
	},
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/gianmarco-g/",
		Icon: LinkedInIcon,
	},
];

function ContactSection() {
	return (
		<Box component="section" sx={styles.contact}>
			<Box sx={styles.socialLinks}>
				{socialLinks.map(({ label, href, Icon }) => (
					<Tooltip key={label} title={label}>
						<a
							href={href}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={label}
						>
							<Icon sx={styles.socialIcon} />
						</a>
					</Tooltip>
				))}
			</Box>

			<Box sx={styles.message}>
				<Typography variant="body1" sx={{ mb: 1, opacity: 0.8 }}>
					Feel free to reach out for jobs and project purposes.
				</Typography>

				<Typography variant="body2" sx={{ opacity: 0.6 }}>
					Note: If you are a recruiter, drop me a message.
				</Typography>
			</Box>
		</Box>
	);
}

export default function Main() {
	return (
		<Box component="main" sx={styles.page}>
			<Meta />

			<Header />

			<Box component="section" sx={styles.section}>
				<Carousel />
			</Box>

			<Box component="section" sx={styles.section}>
				<Competencies />
			</Box>

			<ContactSection />
		</Box>
	);
}
