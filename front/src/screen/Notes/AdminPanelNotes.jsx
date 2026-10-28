import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

// MUI
import {
	Box,
	Container,
	Paper,
	Stack,
	Typography,
	Button,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	TablePagination,
	IconButton,
	Tooltip,
	Divider,
} from "@mui/material";

import NotesOutlinedIcon from "@mui/icons-material/NotesOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import LaunchIcon from "@mui/icons-material/Launch";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import NoteAddOutlinedIcon from "@mui/icons-material/NoteAddOutlined";

// Components
import DeleteNote from "../../components/DeleteNote";
import CircularIndeterminate from "../../components/Spinner";
import Meta from "../../components/Meta";

export default function AdminPanelNotes() {
	const [isLoading, setIsLoading] = useState(true);
	const [notes, setNotes] = useState([]);
	const [error, setError] = useState("");

	// Pagination
	const [page, setPage] = useState(0);
	const [rowsPerPage, setRowsPerPage] = useState(5);

	const fetchNotes = async () => {
		setIsLoading(true);
		setError("");

		try {
			const { data } = await axios.get("/api/note");
			setNotes(Array.isArray(data) ? data : []);
		} catch (err) {
			console.error("Failed to fetch notes:", err);
			setError("Unable to load notes. Please try again.");
		} finally {
			setIsLoading(false);
		}
	};

	useEffect(() => {
		fetchNotes();
	}, []);

	const handleChangePage = (event, newPage) => {
		setPage(newPage);
	};

	const handleChangeRowsPerPage = (event) => {
		setRowsPerPage(parseInt(event.target.value, 10));
		setPage(0);
	};

	const formatDate = (date) => {
		if (!date) return "—";

		const parsedDate = new Date(date);

		if (Number.isNaN(parsedDate.getTime())) return "—";

		return parsedDate.toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric",
		});
	};

	const sortedNotes = [...notes].reverse();

	const paginatedNotes = sortedNotes.slice(
		page * rowsPerPage,
		page * rowsPerPage + rowsPerPage,
	);

	const headerCellStyles = {
		color: "#737373",
		fontSize: "0.72rem",
		fontWeight: 700,
		letterSpacing: "1px",
		textTransform: "uppercase",
		whiteSpace: "nowrap",
		py: 2,
		borderBottom: "1px solid #E5E5E5",
	};

	const bodyCellStyles = {
		color: "#404040",
		fontSize: "0.875rem",
		borderBottom: "1px solid #EEEEEE",
		py: 2,
	};

	return (
		<>
			<Meta
				title="Manage Notes | Admin"
				description="Manage, edit, and delete your notes."
			/>

			<Box
				sx={{
					minHeight: "100vh",
					backgroundColor: "#F7F7F5",
					py: { xs: 4, md: 6 },
				}}
			>
				<Container maxWidth="xl">
					{/* Page header */}
					<Box sx={{ mb: 4 }}>
						<Button
							component={Link}
							to="/profile"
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
							Back to profile
						</Button>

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
								CONTENT MANAGEMENT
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
							Manage Notes
						</Typography>

						<Typography
							sx={{
								mt: 1,
								maxWidth: 650,
								color: "#737373",
								lineHeight: 1.8,
							}}
						>
							Organize your writing, review published notes, and manage your
							existing content.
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

					{/* Notes table */}
					<Paper
						elevation={0}
						sx={{
							backgroundColor: "#FFFFFF",
							border: "1px solid #E5E5E5",
							borderRadius: 2,
							overflow: "hidden",
						}}
					>
						<Box
							sx={{
								p: { xs: 2, md: 3 },
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
								gap: 2,
								flexWrap: "wrap",
							}}
						>
							<Box>
								<Typography
									variant="h6"
									sx={{
										color: "#111111",
										fontWeight: 700,
									}}
								>
									All Notes
								</Typography>

								<Typography variant="body2" sx={{ color: "#737373", mt: 0.5 }}>
									{notes.length} {notes.length === 1 ? "note" : "notes"} in
									total
								</Typography>
							</Box>

							<Button
								component={Link}
								to="/new-note"
								startIcon={<NoteAddOutlinedIcon />}
								sx={{
									color: "#FFFFFF",
									bgcolor: "#111111",
									px: 2,
									py: 1,
									textTransform: "none",
									"&:hover": {
										bgcolor: "#333333",
									},
								}}
							>
								Create note
							</Button>
						</Box>

						<Divider sx={{ borderColor: "#E5E5E5" }} />

						{isLoading ? (
							<Box
								sx={{
									display: "flex",
									flexDirection: "column",
									alignItems: "center",
									gap: 2,
									py: 8,
								}}
							>
								<CircularIndeterminate />
								<Typography sx={{ color: "#737373" }}>
									Loading notes...
								</Typography>
							</Box>
						) : error ? (
							<Box
								sx={{
									textAlign: "center",
									py: 8,
									px: 3,
								}}
							>
								<Typography sx={{ color: "#737373", mb: 2 }}>
									{error}
								</Typography>

								<Button
									onClick={fetchNotes}
									variant="contained"
									sx={{
										bgcolor: "#111111",
										textTransform: "none",
										"&:hover": {
											bgcolor: "#333333",
										},
									}}
								>
									Try again
								</Button>
							</Box>
						) : notes.length === 0 ? (
							<Box
								sx={{
									display: "flex",
									flexDirection: "column",
									alignItems: "center",
									py: 8,
									px: 3,
									textAlign: "center",
								}}
							>
								<NotesOutlinedIcon
									sx={{
										fontSize: 42,
										color: "#737373",
										mb: 2,
									}}
								/>

								<Typography
									variant="h6"
									sx={{
										fontWeight: 700,
										color: "#111111",
										mb: 1,
									}}
								>
									No notes yet
								</Typography>

								<Typography
									sx={{
										color: "#737373",
										mb: 2.5,
									}}
								>
									Start writing and your notes will appear here.
								</Typography>

								<Button
									component={Link}
									to="/new-note"
									variant="contained"
									startIcon={<NoteAddOutlinedIcon />}
									sx={{
										bgcolor: "#111111",
										textTransform: "none",
										"&:hover": {
											bgcolor: "#333333",
										},
									}}
								>
									Create your first note
								</Button>
							</Box>
						) : (
							<>
								<TableContainer
									sx={{
										overflowX: "auto",
										"&::-webkit-scrollbar": {
											height: 6,
										},
										"&::-webkit-scrollbar-thumb": {
											backgroundColor: "#D4D4D4",
											borderRadius: 4,
										},
									}}
								>
									<Table sx={{ minWidth: 750 }}>
										<TableHead sx={{ backgroundColor: "#FAFAF9" }}>
											<TableRow>
												<TableCell sx={headerCellStyles}>ID</TableCell>
												<TableCell sx={headerCellStyles}>Posted</TableCell>
												<TableCell sx={headerCellStyles}>Title</TableCell>
												<TableCell sx={headerCellStyles}>Note</TableCell>
												<TableCell align="center" sx={headerCellStyles}>
													Edit
												</TableCell>
												<TableCell align="center" sx={headerCellStyles}>
													Delete
												</TableCell>
											</TableRow>
										</TableHead>

										<TableBody>
											{paginatedNotes.map((note) => (
												<TableRow
													key={note._id}
													hover
													sx={{
														"&:hover": {
															backgroundColor: "#FAFAF9",
														},
														"&:last-child td": {
															borderBottom: 0,
														},
													}}
												>
													<TableCell sx={bodyCellStyles}>
														<Typography
															sx={{
																fontFamily: "monospace",
																fontSize: "0.8rem",
																color: "#737373",
															}}
														>
															{note._id ? note._id.slice(-4) : "—"}
														</Typography>
													</TableCell>

													<TableCell
														sx={{
															...bodyCellStyles,
															whiteSpace: "nowrap",
														}}
													>
														{formatDate(note.createdAt)}
													</TableCell>

													<TableCell
														sx={{
															...bodyCellStyles,
															maxWidth: 240,
														}}
													>
														<Typography
															sx={{
																color: "#111111",
																fontWeight: 600,
																overflow: "hidden",
																textOverflow: "ellipsis",
																whiteSpace: "nowrap",
															}}
														>
															{note.title || "Untitled"}
														</Typography>
													</TableCell>

													<TableCell sx={bodyCellStyles}>
														<Tooltip title="Open note">
															<Box
																component={Link}
																to={`/note/${note._id}`}
																target="_blank"
																sx={{
																	display: "inline-flex",
																	alignItems: "center",
																	gap: 0.75,
																	color: "#525252",
																	textDecoration: "none",
																	fontSize: "0.875rem",
																	"&:hover": {
																		color: "#111111",
																		textDecoration: "underline",
																	},
																}}
															>
																<LaunchIcon sx={{ fontSize: 16 }} />
																Open
															</Box>
														</Tooltip>
													</TableCell>

													<TableCell align="center" sx={bodyCellStyles}>
														<Tooltip title="Edit note">
															<IconButton
																component={Link}
																to={`/note/update/${note._id}`}
																size="small"
																sx={{
																	color: "#111111",
																	border: "1px solid #E5E5E5",
																	borderRadius: 1.5,
																	"&:hover": {
																		backgroundColor: "#F0F0EE",
																	},
																}}
															>
																<EditOutlinedIcon fontSize="small" />
															</IconButton>
														</Tooltip>
													</TableCell>

													<TableCell align="center" sx={bodyCellStyles}>
														<DeleteNote
															postId={note._id}
															refetch={fetchNotes}
														/>
													</TableCell>
												</TableRow>
											))}
										</TableBody>
									</Table>
								</TableContainer>

								<Divider sx={{ borderColor: "#E5E5E5" }} />

								<TablePagination
									component="div"
									count={notes.length}
									page={Math.min(
										page,
										Math.max(0, Math.ceil(notes.length / rowsPerPage) - 1),
									)}
									onPageChange={handleChangePage}
									rowsPerPage={rowsPerPage}
									onRowsPerPageChange={handleChangeRowsPerPage}
									rowsPerPageOptions={[5, 10, 20, 50]}
									sx={{
										color: "#737373",
										"& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
											{
												fontSize: "0.8rem",
											},
										"& .MuiTablePagination-actions button": {
											color: "#111111",
										},
									}}
								/>
							</>
						)}
					</Paper>
				</Container>
			</Box>
		</>
	);
}
