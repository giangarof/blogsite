import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { HelmetProvider } from "react-helmet-async";
import ReactGA from "react-ga4";
const trackingID = "G-K83VLD00TY";
ReactGA.initialize(trackingID);

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<HelmetProvider>
			<App />
		</HelmetProvider>
	</StrictMode>,
);
