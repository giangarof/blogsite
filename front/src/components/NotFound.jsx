import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const styles = {
	container: {
		minHeight: "90vh",
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		justifyContent: "center",
		textAlign: "center",
		px: 3,
		gap: 2,
	},
	errorCode: {
		fontSize: { xs: "5rem", sm: "8rem" },
		fontWeight: 800,
		lineHeight: 1,
		color: "#c51e1e",
	},
	title: {
		fontWeight: 700,
		color: "inherit",
	},
	description: {
		color: "text.secondary",
		maxWidth: 400,
	},
	button: {
		mt: 2,
		px: 4,
		py: 1.5,
		borderRadius: "8px",
		textTransform: "none",
		fontWeight: 600,
	},
};

export default function NotFound() {
	return (
		<Box component="main" sx={styles.container}>
			<Typography component="p" sx={styles.errorCode}>
				404
			</Typography>

			<Typography component="h1" variant="h4" sx={styles.title}>
				Page Not Found
			</Typography>

			<Typography sx={styles.description}>
				Sorry, the page you're looking for doesn't exist or may have been moved.
			</Typography>

			<Button component={Link} to="/" variant="contained" sx={styles.button}>
				Back to Home
			</Button>
		</Box>
	);
}
