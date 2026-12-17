import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

// MUI
import {
	Box,
	Container,
	TextField,
	Stack,
	Button,
	Paper,
	Typography,
	Alert,
	Divider,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import NoteAddOutlinedIcon from "@mui/icons-material/NoteAddOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";

// ReactQuill
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "../../quill.css";

import Meta from "../../components/Meta";

export default function NewNote() {
	const navigate = useNavigate();

	const [title, setTitle] = useState("");
	const [about, setAbout] = useState("");
	const [description, setDescription] = useState("");

	const [errorMsg, setErrorMsg] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);

	const newNote = async (e) => {
		e.preventDefault();
		// setErrorMsg("");

		if (!title.trim() || !about.trim() || !description.trim()) {
			// setErrorMsg("Please fill in all fields before submitting.");
			toast.error("Please fill up all fields")
			return;
		}

		setIsSubmitting(true);

		try {
			const data = {
				title: title.trim(),
				about: about.trim(),
				description,
			};

			await axios.post("/api/note/new", data);

			toast.success("Note added succesfully");
			navigate("/myblog");
		} catch (err) {
			console.error("Failed to create note:", err);

			// setErrorMsg(
			// 	err.response?.data?.error ||
			// 		err.response?.data?.message ||
			// 		"Unable to create your note. Please try again.",
			// );
			toast.error('Something went wrong')
		} finally {
			setIsSubmitting(false);
		}
	};

	const fontOptions = ["sans-serif", "serif", "monospace"];

	const toolbarOptions = [
		[{ font: fontOptions }],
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

	return (
		<>
			<Meta
				title="New Note | My Blog"
				description="Write and publish a new note."
			/>

			<Box
				sx={{
					minHeight: "100vh",
					backgroundColor: "#F7F7F5",
					py: { xs: 4, md: 6 },
				}}
			>
				<Container maxWidth="md">
					{/* Header */}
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
								<NoteAddOutlinedIcon />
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
							Create a Note
						</Typography>

						<Typography
							sx={{
								mt: 1,
								maxWidth: 650,
								color: "#737373",
								lineHeight: 1.8,
							}}
						>
							Share your thoughts, document what you learn, and turn your ideas
							into something worth revisiting.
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

					{/* Form */}
					<Paper
						component="form"
						onSubmit={newNote}
						elevation={0}
						sx={{
							p: { xs: 2.5, md: 4 },
							backgroundColor: "#FFFFFF",
							border: "1px solid #E5E5E5",
							borderRadius: 2,
						}}
					>
						<Typography
							variant="h6"
							sx={{
								fontWeight: 700,
								color: "#111111",
								mb: 1,
							}}
						>
							Note details
						</Typography>

						<Typography variant="body2" sx={{ color: "#737373", mb: 3 }}>
							Add a title, a short summary, and your full content.
						</Typography>

						<Divider sx={{ mb: 3, borderColor: "#E5E5E5" }} />

						{/* {errorMsg && (
							<Alert
								severity="error"
								onClose={() => setErrorMsg("")}
								sx={{ mb: 3 }}
							>
								{errorMsg}
							</Alert>
						)} */}

						<Stack spacing={3}>
							<TextField
								label="Note title"
								placeholder="Give your note a title"
								value={title}
								onChange={(e) => setTitle(e.target.value)}
								fullWidth
								required
								inputProps={{ maxLength: 150 }}
								sx={{
									"& .MuiOutlinedInput-root": {
										borderRadius: 1.5,
										"&.Mui-focused fieldset": {
											borderColor: "#111111",
										},
									},
									"& .MuiInputLabel-root.Mui-focused": {
										color: "#111111",
									},
								}}
							/>

							<TextField
								label="Brief explanation"
								placeholder="What is this note about?"
								value={about}
								onChange={(e) => setAbout(e.target.value)}
								fullWidth
								required
								multiline
								minRows={2}
								sx={{
									"& .MuiOutlinedInput-root": {
										borderRadius: 1.5,
										"&.Mui-focused fieldset": {
											borderColor: "#111111",
										},
									},
									"& .MuiInputLabel-root.Mui-focused": {
										color: "#111111",
									},
								}}
							/>

							<Box>
								<Typography
									sx={{
										fontWeight: 600,
										color: "#111111",
										mb: 1.5,
									}}
								>
									Note content
								</Typography>

								<Box
									sx={{
										"& .quill-editor .ql-toolbar": {
											borderColor: "#E5E5E5",
											borderRadius: "6px 6px 0 0",
											backgroundColor: "#FAFAF9",
										},
										"& .quill-editor .ql-container": {
											borderColor: "#E5E5E5",
											borderRadius: "0 0 6px 6px",
											fontSize: "1rem",
										},
										"& .quill-editor .ql-editor": {
											minHeight: 280,
											lineHeight: 1.8,
										},
										"& .quill-editor .ql-snow .ql-stroke": {
											stroke: "#333333",
										},
										"& .quill-editor .ql-snow .ql-fill": {
											fill: "#333333",
										},
									}}
								>
									<ReactQuill
										className="quill-editor"
										value={description}
										onChange={setDescription}
										theme="snow"
										modules={{
											toolbar: toolbarOptions,
										}}
										placeholder="Start writing your note..."
									/>
								</Box>
							</Box>

							<Divider sx={{ borderColor: "#E5E5E5" }} />

							<Box
								sx={{
									display: "flex",
									justifyContent: "flex-end",
									flexWrap: "wrap",
									gap: 2,
								}}
							>
								<Button
									component={Link}
									to="/adminpanel-notes"
									disabled={isSubmitting}
									sx={{
										color: "#525252",
										textTransform: "none",
										px: 2.5,
										"&:hover": {
											backgroundColor: "#F5F5F5",
										},
									}}
								>
									Cancel
								</Button>

								<Button
									type="submit"
									variant="contained"
									disabled={isSubmitting}
									startIcon={<SaveOutlinedIcon />}
									sx={{
										px: 3,
										py: 1.2,
										backgroundColor: "#111111",
										color: "#FFFFFF",
										textTransform: "none",
										fontWeight: 600,
										borderRadius: 1.5,
										"&:hover": {
											backgroundColor: "#333333",
										},
										"&.Mui-disabled": {
											backgroundColor: "#A3A3A3",
											color: "#FFFFFF",
										},
									}}
								>
									{isSubmitting ? "Publishing..." : "Publish note"}
								</Button>
							</Box>
						</Stack>
					</Paper>
				</Container>
			</Box>
		</>
	);
}
