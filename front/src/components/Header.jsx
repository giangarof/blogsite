import { Box, Typography, Tooltip, Button, Container } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { Link } from "react-router-dom";

// Styles
const styles = {
	section: {
		minHeight: "100vh",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: "#f9f9f9",
		borderBottom: "1px solid #e0e0e0",
		py: 6,
	},
	container: {
		textAlign: "center",
	},
	title: {
		color: "#222",
		fontWeight: 800,
		lineHeight: 1.2,
		fontSize: { xs: "2.5rem", sm: "3.75rem" },
	},
	subtitle: {
		color: "#555",
		mb: 2,
	},
	tagline: {
		color: "#666",
		maxWidth: 600,
		mx: "auto",
		mb: 4,
	},
	buttons: {
		display: "flex",
		gap: 2,
		justifyContent: "center",
		flexWrap: "wrap",
		mb: 5,
	},
	button: {
		border: "2px solid #000",
		color: "#000",
		fontWeight: 600,
		px: 4,
		py: 1.5,
		borderRadius: "8px",
		textTransform: "none",
		"&:hover": {
			backgroundColor: "#000",
			color: "#fff",
		},
	},
	socials: {
		display: "flex",
		gap: 3,
		justifyContent: "center",
	},
	socialIcon: {
		fontSize: 32,
		color: "#444",
		"&:hover": {
			color: "#1976d2",
		},
	},
};

const navigation = [
	{ label: "View Projects", to: "/projects" },
	{ label: "About Me", to: "/about" },
	{ label: "My Blog", to: "/myblog" },
];

const socialLinks = [
	{
		label: "GitHub",
		href: "https://github.com/yourusername",
		Icon: GitHubIcon,
	},
	{
		label: "LinkedIn",
		href: "https://linkedin.com/in/yourusername",
		Icon: LinkedInIcon,
	},
];

export default function Header() {
	return (
		<Box component="header" sx={styles.section}>
			<Container maxWidth="md" sx={styles.container}>
				<Typography variant="h2" component="h1" sx={styles.title} gutterBottom>
					Gianmarco Garofalo
				</Typography>

				<Typography variant="h5" sx={styles.subtitle} gutterBottom>
					Software Engineer | Full Stack Developer
				</Typography>

				<Typography variant="body1" sx={styles.tagline}>
					Skilled in modern frontend and backend frameworks, software
					architecture, quality assurance, data structures, and algorithms.
					Dedicated to developing complex solutions and simplifying challenging
					technical problems through clean, efficient, and scalable approaches.
				</Typography>

				<Box component="nav" aria-label="Main navigation" sx={styles.buttons}>
					{navigation.map(({ label, to }) => (
						<Button key={to} component={Link} to={to} sx={styles.button}>
							{label}
						</Button>
					))}
				</Box>

				<Box sx={styles.socials}>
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
			</Container>
		</Box>
	);
}
