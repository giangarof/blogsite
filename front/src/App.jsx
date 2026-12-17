import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";

// Layout
import Layout from "./layout/layout.jsx";

// Screens
import Main from "./screen/Main.jsx";

// User
import AboutMe from "./screen/User/About.jsx";
import Profile from "./screen/User/Profile.jsx";
import UserUpdate from "./screen/User/UserUpdate.jsx";
import Signin from "./screen/User/Signin.jsx";

// Projects
import Projects from "./screen/Posts/Projects.jsx";
import NewPost from "./screen/Posts/newPost.jsx";
import Post from "./screen/Posts/Post.jsx";
import UpdateForm from "./screen/Posts/UpdateForm.jsx";
import AdminPanel from "./screen/Posts/AdminPanel.jsx";

// Notes
import Now from "./screen/Notes/Notes.jsx";
import NewNote from "./screen/Notes/newNote.jsx";
import AdminPanelNotes from "./screen/Notes/AdminPanelNotes.jsx";
import NoteById from "./screen/Notes/NoteById.jsx";
import NoteByIdUpdate from "./screen/Notes/NoteByIdUpdate.jsx";

// 404
import NotFound from "./components/NotFound.jsx";

// Recovery
import RestorePassword from "./screen/User/RestorePassword.jsx";
import RestorePasswordUpdate from "./screen/User/RestorePasswordUpdate.jsx";
import { useState } from "react";

function App() {
	// const [userLogged,setUserLogged] = useState('')
	return (
		<>
			<BrowserRouter>
				<ToastContainer position="top-right" autoClose={3000} theme="light" />
				<Routes>
					{/* add routes from main */}
					<Route path="/" element={<Layout />}>
						<Route index element={<Main />} />
						{/* User */}
						<Route path="profile" element={<Profile />} />
						<Route path="about" element={<AboutMe />} />
						<Route path="/user/update" element={<UserUpdate />} />
						<Route path="/signin" element={<Signin  />} />
						{/* <Route path="/signup" element={<Register />} /> */}
						{/* Projects / Posts */}
						<Route path="projects" element={<Projects />} />
						<Route path="/new" element={<NewPost />} />
						<Route path="/post/:id" element={<Post />} />
						<Route path="/post/update/:id" element={<UpdateForm />} />
						<Route path="/adminpanel" element={<AdminPanel />} />
						{/* Notes */}
						<Route path="myblog" element={<Now />} />
						<Route path="/note/:id" element={<NoteById />} />
						<Route path="/note/update/:id" element={<NoteByIdUpdate />} />
						<Route path="/new-note" element={<NewNote />} />
						<Route path="/adminpanel-notes" element={<AdminPanelNotes />} />
						{/* Recovery */}
						<Route path="/recover" element={<RestorePassword />} />
						<Route path="/recover/:token" element={<RestorePasswordUpdate />} />
						{/* All routes, if a route is not found */}
						<Route path="*" element={<NotFound />} />

						{/* Search */}
						<Route path="/search/:keyword" element={<Projects />} />
					</Route>
				</Routes>
			</BrowserRouter>
		</>
	);
}

export default App;
