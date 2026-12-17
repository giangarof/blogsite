import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

// MUI
import {
	Box,
	Button,
	Container,
	Typography,
	Paper,
	TextField,
	Stack,
	Divider,
	Alert,
} from "@mui/material";

// Icons
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import EditNoteOutlinedIcon from "@mui/icons-material/EditNoteOutlined";

// Dependencies
import axios from "axios";

// Quill
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "../../quill.css";

// Components
import CircularIndeterminate from "../../components/Spinner";

export default function NoteByIdUpdate() {
	const [title, setTitle] = useState("");
	const [about, setAbout] = useState("");
	const [description, setDescription] = useState("");
	const [postId, setPostId] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [isFetching, setIsFetching] = useState(true);
	const [errorMsg, setErrorMsg] = useState("");

	const navigate = useNavigate();
	const { id } = useParams();

	useEffect(() => {
		const fetchNote = async () => {
			setIsFetching(true);
			setErrorMsg("");

			try {
				const response = await axios.get(`/api/note/${id}`);
				const updateData = response.data.data;

				if (!updateData) {
					// setErrorMsg("This note could not be found.");
					toast.error("Note doesnt exist")
					return;
				}

				setTitle(updateData.title || "");
				setAbout(updateData.about || "");
				setDescription(updateData.description || "");
				setPostId(updateData._id || id);
			} catch (error) {
				console.error("Failed to fetch note:", error);
				// setErrorMsg(
				// 	error.response?.data?.message ||
				// 		"Unable to load this note. Please try again.",
				// );
				toast.error("Something went wrong.")
			} finally {
				setIsFetching(false);
			}
		};

		fetchNote();
	}, [id]);

	const toolbarOptions = [
		[{ font: ["sans-serif", "serif", "monospace"] }],
		[{ header: [1, 2, false] }],
		["bold", "italic", "underline", "strike"],
		["blockquote", "code-block"],
		[{ list: "ordered" }, { list: "bullet" }],
		[{ script: "sub" }, { script: "super" }],
		[{ indent: "-1" }, { indent: "+1" }],
		[{ direction: "rtl" }],
		[{ color: [] }, { background: [] }],
		[{ align: [] }],
		["clean"],
		["link", "image", "video"],
	];

	const modules = {
		toolbar: toolbarOptions,
	};

	const handleGoBack = () => {
		navigate(`/note/${postId || id}`);
	};

	const submitUpdate = async (e) => {
		e.preventDefault();
		setErrorMsg("");

		// if (!title.trim()) {
		// 	setErrorMsg("Please enter a title for your note.");
		// 	return;
		// }

		// if (!about.trim()) {
		// 	setErrorMsg("Please enter a brief explanation of your note.");
		// 	return;
		// }

		if (!title.trim() || !about.trim()) {
			toast.error("Please fill up all fields")
			return
		}

		// Quill can produce HTML even when its editor looks empty.
		const plainDescription = description
			.replace(/<[^>]*>/g, "")
			.replace(/&nbsp;/g, " ")
			.trim();

		if (!plainDescription) {
			// setErrorMsg("Please enter a description for your note.");
			toast.error("Something went wrong")
			return;
		}

		setIsLoading(true);

		try {
			const formData = {
				title: title.trim(),
				about: about.trim(),
				description,
			};

			await axios.put(`/api/note/${postId || id}`, formData);

			toast.success("Note updated successfully");
			navigate(`/note/${postId || id}`);
		} catch (error) {
			console.error("Failed to update note:", error);
			toast.error("Something went wrong")

			// setErrorMsg(
			// 	error.response?.data?.message ||
			// 		error.response?.data?.error ||
			// 		"Something went wrong while updating your note.",
			// );
		} finally {
			setIsLoading(false);
		}
	};

	if (isFetching) {
		return (
			<Box
				sx={{
					minHeight: "60vh",
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					justifyContent: "center",
					gap: 2,
					bgcolor: "#F7F7F5",
				}}
			>
				<CircularIndeterminate />
				<Typography sx={{ color: "#737373" }}>Loading note...</Typography>
			</Box>
		);
	}

	if (errorMsg && !postId) {
		return (
			<Box
				sx={{
					minHeight: "80vh",
					display: "flex",
					alignItems: "center",
					bgcolor: "#F7F7F5",
					py: 5,
				}}
			>
				<Container maxWidth="sm">
					<Paper
						elevation={0}
						sx={{
							p: { xs: 3, md: 5 },
							bgcolor: "#FFFFFF",
							border: "1px solid #E5E5E5",
							borderRadius: 3,
							textAlign: "center",
						}}
					>
						<Typography
							variant="h5"
							sx={{ color: "#111111", fontWeight: 700, mb: 2 }}
						>
							Unable to open note
						</Typography>

						<Typography sx={{ color: "#737373", mb: 3 }}>{errorMsg}</Typography>

						<Button
							onClick={() => navigate("/myblog")}
							variant="contained"
							sx={{
								bgcolor: "#111111",
								textTransform: "none",
								"&:hover": { bgcolor: "#333333" },
							}}
						>
							Back to Notes
						</Button>
					</Paper>
				</Container>
			</Box>
		);
	}

	return (
		<Box
			sx={{
				minHeight: "100vh",
				bgcolor: "#F7F7F5",
				py: { xs: 3, md: 5 },
			}}
		>
			<Container maxWidth="md">
				<Button
					onClick={handleGoBack}
					startIcon={<ArrowBackOutlinedIcon />}
					sx={{
						mb: 3,
						color: "#111111",
						textTransform: "none",
						fontWeight: 600,
						"&:hover": { bgcolor: "#EAEAE7" },
					}}
				>
					Back to Note
				</Button>

				<Paper
					component="form"
					onSubmit={submitUpdate}
					elevation={0}
					sx={{
						bgcolor: "#FFFFFF",
						border: "1px solid #E5E5E5",
						borderRadius: 3,
						overflow: "hidden",
					}}
				>
					{/* Header */}
					<Box sx={{ p: { xs: 3, md: 5 }, pb: 3 }}>
						<Stack
							direction="row"
							alignItems="center"
							spacing={1.5}
							sx={{ mb: 2.5 }}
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
								<EditNoteOutlinedIcon />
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
							Update Note
						</Typography>

						<Typography
							sx={{
								mt: 1,
								maxWidth: 600,
								color: "#737373",
								lineHeight: 1.8,
							}}
						>
							Refine your title, summary, and content using the rich text
							editor.
						</Typography>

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

					{/* Form fields */}
					<Stack spacing={3} sx={{ p: { xs: 3, md: 5 } }}>
						{/* {errorMsg && (
							<Alert severity="error" onClose={() => setErrorMsg("")}>
								{errorMsg}
							</Alert>
						)} */}

						<TextField
							label="Note title"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							required
							fullWidth
							disabled={isLoading}
							inputProps={{ maxLength: 150 }}
						/>

						<TextField
							label="Brief explanation"
							value={about}
							onChange={(e) => setAbout(e.target.value)}
							required
							fullWidth
							multiline
							minRows={2}
							disabled={isLoading}
						/>

						<Box>
							<Typography
								sx={{
									color: "#111111",
									fontWeight: 600,
									mb: 1.5,
								}}
							>
								Note content
							</Typography>

							<Box
								sx={{
									"& .quill-editor .ql-toolbar": {
										borderColor: "#E5E5E5",
										borderRadius: "8px 8px 0 0",
										bgcolor: "#FCFCFB",
									},
									"& .quill-editor .ql-container": {
										borderColor: "#E5E5E5",
										borderRadius: "0 0 8px 8px",
										fontSize: "1rem",
									},
									"& .quill-editor .ql-editor": {
										minHeight: "280px",
										lineHeight: 1.8,
										color: "#262626",
									},
									"& .quill-editor .ql-editor.ql-blank::before": {
										color: "#A3A3A3",
										fontStyle: "normal",
									},
								}}
							>
								<ReactQuill
									className="quill-editor"
									value={description}
									onChange={setDescription}
									theme="snow"
									modules={modules}
									readOnly={isLoading}
									placeholder="Write your note here..."
								/>
							</Box>
						</Box>

						<Divider sx={{ borderColor: "#E5E5E5" }} />

						<Stack
							direction={{ xs: "column-reverse", sm: "row" }}
							spacing={1.5}
							justifyContent="flex-end"
						>
							<Button
								variant="outlined"
								onClick={handleGoBack}
								disabled={isLoading}
								sx={{
									minHeight: 48,
									px: 3,
									color: "#111111",
									borderColor: "#D4D4D4",
									textTransform: "none",
									"&:hover": {
										borderColor: "#111111",
										bgcolor: "#F7F7F5",
									},
								}}
							>
								Cancel
							</Button>

							<Button
								type="submit"
								variant="contained"
								disabled={isLoading}
								sx={{
									minHeight: 48,
									minWidth: 160,
									px: 3,
									bgcolor: "#111111",
									color: "#FFFFFF",
									fontWeight: 600,
									textTransform: "none",
									"&:hover": { bgcolor: "#333333" },
								}}
							>
								{isLoading ? <CircularIndeterminate /> : "Save Changes"}
							</Button>
						</Stack>
					</Stack>
				</Paper>
			</Container>
		</Box>
	);
}
