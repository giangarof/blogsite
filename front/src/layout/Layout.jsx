import { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import { Outlet } from "react-router-dom";
import axios from "axios";

const Layout = () => {
	const [profile, setProfile] = useState(null);

    const fetchProfile = async () => {
        try {
            const res = await axios.get("/api/user/profile");
            setProfile(res.data.user);
        } catch (error) {
            setProfile(null);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);
	return (
		<>
			<Navbar profile={profile} setProfile={setProfile}/>
			<Outlet context={{fetchProfile}}/>
		</>
	);
};

export default Layout;
