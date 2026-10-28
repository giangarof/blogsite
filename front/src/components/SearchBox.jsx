import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
	Box,
	CircularProgress,
	Divider,
	IconButton,
	List,
	ListItemButton,
	ListItemText,
	Paper,
	TextField,
	Typography,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";

export default function SearchBox() {
	const navigate = useNavigate();

	const [keyword, setKeyword] = useState("");
	const [suggestions, setSuggestions] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		const trimmedKeyword = keyword.trim();

		if (!trimmedKeyword) {
			setSuggestions([]);
			setError("");
			setLoading(false);
			return;
		}

		let cancelled = false;

		const controller = new AbortController();

		const fetchSuggestions = async () => {
			setLoading(true);
			setError("");

			try {
				const { data } = await axios.get("/api/post", {
					params: { keyword: trimmedKeyword },
					signal: controller.signal,
				});

				if (!cancelled) {
					setSuggestions(Array.isArray(data) ? data : []);
				}
			} catch (err) {
				if (!cancelled && err.code !== "ERR_CANCELED") {
					console.error("Failed to fetch suggestions:", err);

					setSuggestions([]);
					setError("Unable to load search suggestions.");
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		const debounce = setTimeout(fetchSuggestions, 300);

		return () => {
			cancelled = true;
			clearTimeout(debounce);
			controller.abort();
		};
	}, [keyword]);

	const submitHandler = (event) => {
		event.preventDefault();

		const trimmedKeyword = keyword.trim();

		if (trimmedKeyword) {
			setSuggestions([]);
			navigate(`/search/${encodeURIComponent(trimmedKeyword)}`);
		} else {
			navigate("/projects");
		}
	};

	const selectSuggestion = (id) => {
		setSuggestions([]);
		navigate(`/post/${id}`);
	};

	const clearSearch = () => {
		setKeyword("");
		setSuggestions([]);
		setError("");
	};

	return (
		<Box sx={{ width: "100%" }}>
			<Paper
				component="form"
				onSubmit={submitHandler}
				elevation={0}
				sx={{
					display: "flex",
					alignItems: "center",
					width: "100%",
					p: 0.75,
					border: "1px solid #E5E5E5",
					borderRadius: 2.5,
					bgcolor: "#FFFFFF",
					transition: "border-color 0.2s, box-shadow 0.2s",
					"&:focus-within": {
						borderColor: "#A3A3A3",
						boxShadow: "0 0 0 3px rgba(0, 0, 0, 0.04)",
					},
				}}
			>
				<TextField
					fullWidth
					value={keyword}
					onChange={(event) => setKeyword(event.target.value)}
					placeholder="Search projects by technology..."
					variant="standard"
					slotProps={{
						input: {
							disableUnderline: true,
							startAdornment: (
								<SearchIcon
									sx={{
										color: "#737373",
										mr: 1.5,
									}}
								/>
							),
						},
					}}
					sx={{
						px: 1.5,
						py: 1,
						"& input": {
							color: "#111111",
							fontSize: "0.95rem",
						},
						"& input::placeholder": {
							color: "#737373",
							opacity: 1,
						},
					}}
				/>

				{loading && (
					<CircularProgress
						size={20}
						sx={{
							color: "#737373",
							mx: 1,
							flexShrink: 0,
						}}
					/>
				)}

				{keyword && (
					<IconButton
						type="button"
						onClick={clearSearch}
						aria-label="Clear search"
						size="small"
						sx={{
							color: "#737373",
							"&:hover": {
								bgcolor: "#F1F1EF",
								color: "#111111",
							},
						}}
					>
						<CloseIcon fontSize="small" />
					</IconButton>
				)}

				<Divider
					orientation="vertical"
					flexItem
					sx={{
						mx: 1,
						my: 0.75,
						borderColor: "#E5E5E5",
					}}
				/>

				<IconButton
					type="submit"
					aria-label="Search projects"
					sx={{
						width: 42,
						height: 42,
						flexShrink: 0,
						borderRadius: 2,
						bgcolor: "#111111",
						color: "#FFFFFF",
						"&:hover": {
							bgcolor: "#333333",
						},
					}}
				>
					<SearchIcon />
				</IconButton>
			</Paper>

			{/* Autocomplete suggestions */}
			{(suggestions.length > 0 || error) && (
				<Paper
					elevation={0}
					sx={{
						mt: 1,
						overflow: "hidden",
						border: "1px solid #E5E5E5",
						borderRadius: 2.5,
						bgcolor: "#FFFFFF",
					}}
				>
					{error ? (
						<Typography
							sx={{
								p: 2,
								color: "#737373",
								fontSize: "0.875rem",
							}}
						>
							{error}
						</Typography>
					) : (
						<>
							<Typography
								variant="overline"
								sx={{
									display: "block",
									px: 2,
									pt: 1.5,
									color: "#737373",
									fontWeight: 600,
									letterSpacing: "1px",
								}}
							>
								Search suggestions
							</Typography>

							<List disablePadding>
								{suggestions.map((item) => (
									<ListItemButton
										key={item._id}
										onClick={() => selectSuggestion(item._id)}
										sx={{
											px: 2,
											py: 1.5,
											borderTop: "1px solid #F1F1EF",
											"&:hover": {
												bgcolor: "#F7F7F5",
											},
										}}
									>
										<ListItemText
											primary={item.title}
											secondary={item.tech || ""}
											primaryTypographyProps={{
												fontWeight: 600,
												color: "#111111",
											}}
											secondaryTypographyProps={{
												color: "#737373",
												noWrap: true,
											}}
										/>
									</ListItemButton>
								))}
							</List>
						</>
					)}
				</Paper>
			)}

			{!loading && keyword.trim() && suggestions.length === 0 && !error && (
				<Typography
					sx={{
						mt: 1.5,
						px: 1,
						color: "#737373",
						fontSize: "0.875rem",
					}}
				>
					No matching suggestions.
				</Typography>
			)}
		</Box>
	);
}
