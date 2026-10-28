
import { useEffect, useState } from "react";
import axios from "axios";
import DOMPurify from "dompurify";
import { Link } from "react-router-dom";

import {
	Alert,
	Avatar,
	Box,
	Chip,
	Container,
	Paper,
	Stack,
	Typography,
	Link as MuiLink,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import CreateIcon from "@mui/icons-material/Create";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import ArticleIcon from "@mui/icons-material/Article";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import DashboardCustomizeIcon from "@mui/icons-material/DashboardCustomize";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";


const initialUser = {
	name: "",
	username: "",
	email: "",
	about: "",
	isAdmin: false,
};

const dashboardGroups = [
	{
		title: "Projects",
		description: "Create and manage your projects.",
		icon: <FolderOpenIcon />,
		color: "#111111",
		background: "#F5F5F3",
		actions: [
			{
				to: "/new",
				text: "Add Project",
				description: "Start a new project",
				icon: <AddIcon />,
			},
			{
				to: "/adminpanel",
				text: "Admin Panel",
				description: "Manage all projects",
				icon: <AdminPanelSettingsIcon />,
			},
		],
	},
	{
		title: "Blog",
		description: "Write and manage your notes.",
		icon: <ArticleIcon />,
		color: "#111111",
		background: "#F5F5F3",
		actions: [
			{
				to: "/new-note",
				text: "Add Note",
				description: "Create a new note",
				icon: <CreateIcon />,
			},
			{
				to: "/adminpanel-notes",
				text: "Notes Panel",
				description: "Manage all notes",
				icon: <AdminPanelSettingsIcon />,
			},
		],
	},
	{
		title: "Profile",
		description: "Manage your account details.",
		icon: <PersonOutlineIcon />,
		color: "#111111",
		background: "#F5F5F3",
		actions: [
			{
				to: "/user/update",
				text: "Update Profile",
				description: "Edit your profile details",
				icon: <ManageAccountsIcon />,
			},
		],
	},
];

const paperStyles = {
	borderRadius: 4,
	border: "1px solid #E5E5E5",
	bgcolor: "#FFFFFF",
	boxShadow: "0 4px 20px rgba(0, 0, 0, 0.025)",
};

const sectionIconStyles = {
	width: 46,
	height: 46,
	flexShrink: 0,
	borderRadius: 2.5,
	display: "grid",
	placeItems: "center",
	bgcolor: "#111111",
	color: "#FFFFFF",
};

export default function Profile() {
	const [user, setUser] = useState(initialUser);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const fetchUser = async () => {
			try {
				setLoading(true);
				setError("");

				const res = await axios.get("/api/user/profile");
				const data = res.data.user;

				setUser({
					name: data.name ?? "",
					username: data.username ?? "",
					email: data.email ?? "",
					about: data.about ?? "",
					isAdmin: data.isAdmin ?? false,
				});
			} catch (err) {
				console.error("Failed to fetch user:", err);
				setError("Unable to load your profile. Please try again.");
			} finally {
				setLoading(false);
			}
		};

		fetchUser();
	}, []);

	if (loading) {
		return (
			<PageContainer>
				<Typography role="status" color="text.secondary">
					Loading your dashboard...
				</Typography>
			</PageContainer>
		);
	}

	if (error) {
		return (
			<PageContainer>
				<Alert severity="error" sx={{ borderRadius: 3 }}>
					{error}
				</Alert>
			</PageContainer>
		);
	}

	const sanitizedAbout = DOMPurify.sanitize(user.about);

	return (
		<Box
			sx={{
				minHeight: "100vh",
				bgcolor: "#F7F7F5",
				py: { xs: 3, md: 6 },
			}}
		>
			<Container maxWidth="lg">
				<Stack spacing={{ xs: 3, md: 4 }}>
					{/* Profile Header */}
					<Paper
						elevation={0}
						sx={{
							...paperStyles,
							overflow: "hidden",
						}}
					>
						<Box
							sx={{
								height: { xs: 90, md: 100 },
								background:
									"linear-gradient(120deg, #111111 0%, #292929 60%, #454545 100%)",
							}}
						/>

						<Box
							sx={{
								px: { xs: 3, md: 5 },
								pt: 4,
								pb: 4,
								display: "flex",
								alignItems: {
									xs: "flex-start",
									sm: "center",
								},
								flexDirection: {
									xs: "column",
									sm: "row",
								},
								gap: 2.5,
							}}
						>
							

							<Box sx={{ flex: 1, minWidth: 0 }}>
								<Stack
									direction="row"
									alignItems="center"
									flexWrap="wrap"
									gap={1.25}
								>
									<Typography
										variant="h4"
										sx={{
											fontSize: {
												xs: "1.6rem",
												md: "2rem",
											},
											fontWeight: 750,
											letterSpacing: "-0.7px",
											color: "#111111",
										}}
									>
										{user.name || "Your Profile"}
									</Typography>

									{user.isAdmin && (
										<Chip
											label="Admin"
											size="small"
											icon={<AdminPanelSettingsIcon />}
											sx={{
												bgcolor: "#111111",
												color: "#FFFFFF",
												fontWeight: 500,
												"& .MuiChip-icon": {
													color: "#FFFFFF",
												},
											}}
										/>
									)}
								</Stack>

								{user.username && (
									<Typography color="text.secondary" sx={{ mt: 0.5 }}>
										@{user.username}
									</Typography>
								)}

								{user.email && (
									<Stack
										direction="row"
										alignItems="center"
										spacing={1}
										sx={{ mt: 1.5 }}
									>
										<EmailOutlinedIcon
											fontSize="small"
											sx={{ color: "#737373" }}
										/>

										<Typography
											variant="body2"
											color="text.secondary"
											sx={{
												overflowWrap: "anywhere",
											}}
										>
											{user.email}
										</Typography>
									</Stack>
								)}
							</Box>

							<Box
								sx={{
									display: {
										xs: "none",
										md: "block",
									},
									maxWidth: 190,
									borderLeft: "1px solid #E5E5E5",
									pl: 3,
								}}
							>
								
							</Box>
						</Box>
					</Paper>

					{/* Dashboard */}
					<Paper
						elevation={0}
						sx={{
							...paperStyles,
							p: { xs: 3, md: 4 },
						}}
					>
						<Stack
							direction="row"
							alignItems="center"
							spacing={1.5}
							sx={{ mb: 3.5 }}
						>
							<Box sx={sectionIconStyles}>
								<DashboardCustomizeIcon />
							</Box>

							<Box>
								<Typography
									variant="h5"
									sx={{
										fontWeight: 700,
										letterSpacing: "-0.5px",
										color: "#111111",
									}}
								>
									Dashboard
								</Typography>

								<Typography
									variant="body2"
									sx={{
										mt: 0.3,
										color: "#737373",
									}}
								>
									Manage your projects, blog and profile.
								</Typography>
							</Box>
						</Stack>

						{user.isAdmin ? (
							<Box
								sx={{
									display: "grid",
									gridTemplateColumns: {
										xs: "1fr",
										md: "repeat(2, minmax(0, 1fr))",
										lg: "repeat(3, minmax(0, 1fr))",
									},
									gap: 2,
									alignItems: "stretch",
								}}
							>
								{dashboardGroups.map((group) => (
									<DashboardGroup key={group.title} group={group} />
								))}
							</Box>
						) : (
							<Alert
								severity="info"
								icon={false}
								sx={{
									borderRadius: 2,
									bgcolor: "#F7F7F5",
									color: "#525252",
									border: "1px solid #E5E5E5",
								}}
							>
								Your account doesn't have admin privileges.
							</Alert>
						)}
					</Paper>

					{/* About */}
					{user.about && (
						<Paper
							elevation={0}
							sx={{
								...paperStyles,
								p: { xs: 3, md: 4 },
							}}
						>
							<Stack
								direction="row"
								alignItems="center"
								spacing={1.5}
								sx={{ mb: 2 }}
							>
								<Box sx={sectionIconStyles}>
									<PersonOutlineIcon />
								</Box>

								<Typography
									variant="h6"
									sx={{
										fontWeight: 700,
										color: "#111111",
										letterSpacing: "-0.3px",
									}}
								>
									About Me
								</Typography>
							</Stack>

							<Typography
								component="div"
								variant="body1"
								sx={{
									color: "#525252",
									lineHeight: 1.9,
									overflowWrap: "anywhere",
									"& ul, & ol": {
										pl: 3,
										my: 1,
									},
									"& li": {
										mb: 0.5,
									},
									"& p": {
										mb: 1,
									},
									"& a": {
										color: "#111111",
										textDecorationColor: "#A3A3A3",
									},
								}}
								dangerouslySetInnerHTML={{
									__html: sanitizedAbout,
								}}
							/>
						</Paper>
					)}
				</Stack>
			</Container>
		</Box>
	);
}

function PageContainer({ children }) {
	return (
		<Box
			sx={{
				minHeight: "100vh",
				bgcolor: "#F7F7F5",
				py: { xs: 3, md: 6 },
			}}
		>
			<Container maxWidth="lg">{children}</Container>
		</Box>
	);
}

function DashboardGroup({ group }) {
	return (
		<Box
			sx={{
				p: 2.5,
				border: "1px solid #E5E5E5",
				borderRadius: 3,
				bgcolor: "#FFFFFF",
				minWidth: 0,
				transition: "border-color 0.25s, box-shadow 0.25s",

				"&:hover": {
					borderColor: "#B8B8B8",
					boxShadow: "0 8px 24px rgba(0, 0, 0, 0.05)",
				},
			}}
		>
			<Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2.5 }}>
				<Box
					sx={{
						width: 44,
						height: 44,
						flexShrink: 0,
						borderRadius: 2,
						display: "grid",
						placeItems: "center",
						bgcolor: "#111111",
						color: "#FFFFFF",
					}}
				>
					{group.icon}
				</Box>

				<Box sx={{ minWidth: 0 }}>
					<Typography
						sx={{
							fontWeight: 700,
							color: "#111111",
						}}
					>
						{group.title}
					</Typography>

					<Typography
						variant="caption"
						sx={{
							display: "block",
							mt: 0.3,
							color: "#737373",
							lineHeight: 1.6,
						}}
					>
						{group.description}
					</Typography>
				</Box>
			</Stack>

			<Stack spacing={1.5}>
				{group.actions.map((action) => (
					<DashboardAction key={action.to} action={action} />
				))}
			</Stack>
		</Box>
	);
}

function DashboardAction({ action }) {
	return (
		<MuiLink
			component={Link}
			to={action.to}
			underline="none"
			aria-label={`${action.text}: ${action.description}`}
			sx={{
				display: "flex",
				alignItems: "center",
				gap: 1.5,
				p: 1.5,
				minWidth: 0,
				borderRadius: 2.5,
				border: "1px solid #E8E8E8",
				bgcolor: "#FFFFFF",
				color: "#111111",
				transition:
					"background-color 0.2s, border-color 0.2s, transform 0.2s, box-shadow 0.2s",

				"&:hover": {
					bgcolor: "#F7F7F5",
					borderColor: "#B8B8B8",
					transform: "translateY(-2px)",
					boxShadow: "0 6px 16px rgba(0, 0, 0, 0.05)",
				},

				"&:focus-visible": {
					outline: "2px solid #111111",
					outlineOffset: 3,
				},
			}}
		>
			<Box
				sx={{
					width: 40,
					height: 40,
					flexShrink: 0,
					borderRadius: 2,
					display: "grid",
					placeItems: "center",
					bgcolor: "#111111",
					color: "#FFFFFF",
				}}
			>
				{action.icon}
			</Box>

			<Box sx={{ flex: 1, minWidth: 0 }}>
				<Typography
					variant="body2"
					sx={{
						fontWeight: 650,
						color: "#111111",
					}}
				>
					{action.text}
				</Typography>

				<Typography
					variant="caption"
					sx={{
						display: "block",
						mt: 0.3,
						color: "#737373",
						lineHeight: 1.5,
					}}
				>
					{action.description}
				</Typography>
			</Box>

			<ArrowForwardIcon
				fontSize="small"
				sx={{
					color: "#737373",
					flexShrink: 0,
					transition: "transform 0.2s",
					".MuiLink-root:hover &": {
						transform: "translateX(3px)",
					},
				}}
			/>
		</MuiLink>
	);
}
