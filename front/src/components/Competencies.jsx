import React from "react";

// MUI
import { Box, Container, Divider, Typography } from "@mui/material";

const competencies = [
	{
		title: "Frontend",
		skills: [
			"React.js",
			"Next.js",
			"Vue.js",
			"HTML/CSS/Sass",
			"JavaScript/TypeScript",
		],
	},
	{
		title: "Backend",
		skills: [
			"Node.js/Express",
			"Java/Spring",
			"Python/Flask/FastAPI",
			"SQL/MySQL",
			"NoSQL/MongoDB",
		],
	},
	{
		title: "Testing",
		skills: ["Jest", "Vitest", "Pytest"],
	},
	{
		title: "Cloud",
		skills: ["AWS", "Azure"],
	},
];

const styles = {
	container: {
		color: "white",
		pb: "2rem",
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		gap: "1rem",
		width: "100%",
	},
	sections: {
		display: "flex",
		flexDirection: { xs: "column", sm: "row" },
		justifyContent: "space-around",
		gap: { xs: "2rem", sm: "5rem" },
	},
	details: {
		display: "flex",
		flexDirection: "column",
		gap: { xs: ".4rem", sm: "1rem" },
	},
};

export default function Competencies() {
	return (
		<Container sx={styles.container}>
			<Typography variant="h4">Competencies</Typography>

			<Box sx={styles.sections}>
				{competencies.map((category) => (
					<Box key={category.title}>
						<Typography variant="h5">{category.title}</Typography>

						<Divider sx={{ bgcolor: "white" }} />

						<Box sx={styles.details}>
							{category.skills.map((skill) => (
								<Typography key={skill}>{skill}</Typography>
							))}
						</Box>
					</Box>
				))}
			</Box>
		</Container>
	);
}
