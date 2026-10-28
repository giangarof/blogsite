import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import {
	AppBar,
	Toolbar,
	Container,
	Box,
	Stack,
	Typography,
	IconButton,
	Menu,
	MenuItem,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import Logout from "./Logout.jsx";

const publicLinks = [
	{ label: "Home", to: "/" },
	{ label: "Projects", to: "/projects" },
	{ label: "My Blog", to: "/myblog" },
	{ label: "About Me", to: "/about" },
];

const styles = {
	appBar: {
		backgroundColor: "#000",
		color: "#fff",
	},
	toolbar: {
		justifyContent: "space-between",
		minHeight: 72,
	},
	brand: {
		color: "inherit",
		textDecoration: "none",
		fontWeight: 700,
	},
	desktopLinks: {
		display: { xs: "none", md: "flex" },
		alignItems: "center",
		gap: 3,
	},
	mobileMenuButton: {
		display: { xs: "flex", md: "none" },
	},
	link: {
		color: "inherit",
		textDecoration: "none",
		"&:hover": {
			color: "#bdbdbd",
		},
	},
};

export default function Navbar() {
	const [profile, setProfile] = useState(null);
	const [anchorElNav, setAnchorElNav] = useState(null);

	const isAuthenticated = Boolean(profile);

	useEffect(() => {
		const fetchProfile = async () => {
			try {
				const res = await axios.get("/api/user/profile");
				setProfile(res.data.user);
			} catch (error) {
				setProfile(null);
				console.error(
					"Could not fetch profile:",
					error.response?.data?.message || error.message,
				);
			}
		};

		fetchProfile();
	}, []);

	const handleOpenNavMenu = (event) => {
		setAnchorElNav(event.currentTarget);
	};

	const handleCloseNavMenu = () => {
		setAnchorElNav(null);
	};

	const handleLogout = () => {
		setProfile(null);
		setAnchorElNav(null);
	};

	const renderLink = ({ label, to }) => (
		<Typography key={to} component={Link} to={to} sx={styles.link}>
			{label}
		</Typography>
	);

	return (
		<AppBar position="static" sx={styles.appBar}>
			<Container maxWidth="lg">
				<Toolbar disableGutters sx={styles.toolbar}>
					{/* Site title */}
					<Typography component={Link} to="/" variant="h5" sx={styles.brand}>
						MyBlogsite
					</Typography>

					{/* Desktop navigation */}
					<Stack direction="row" sx={styles.desktopLinks}>
						{isAuthenticated ? (
							<>
								{renderLink({
									label: profile.name || "Profile",
									to: "/profile",
								})}
								<Logout onLogout={handleLogout} />
							</>
						) : (
							publicLinks.map(renderLink)
						)}
					</Stack>

					{/* Mobile navigation */}
					<Box sx={styles.mobileMenuButton}>
						<IconButton
							color="inherit"
							aria-label="Open navigation menu"
							aria-controls="navbar-menu"
							aria-haspopup="true"
							onClick={handleOpenNavMenu}
						>
							<MenuIcon />
						</IconButton>

						<Menu
							id="navbar-menu"
							anchorEl={anchorElNav}
							open={Boolean(anchorElNav)}
							onClose={handleCloseNavMenu}
						>
							{(isAuthenticated
								? [
										{
											label: profile.name || "Profile",
											to: "/profile",
										},
									]
								: publicLinks
							).map(({ label, to }) => (
								<MenuItem
									key={to}
									component={Link}
									to={to}
									onClick={handleCloseNavMenu}
								>
									{label}
								</MenuItem>
							))}

							{isAuthenticated && (
								<MenuItem onClick={() => setAnchorElNav(null)}>
									<Logout onLogout={handleLogout} />
								</MenuItem>
							)}
						</Menu>
					</Box>
				</Toolbar>
			</Container>
		</AppBar>
	);
}
