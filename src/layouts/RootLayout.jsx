import { Fragment } from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router";
import Footer from "./Footer";
import { ToastContainer } from "react-toastify";
import ScrollToTop from "../components/ScrollToTop";

const RootLayout = () => {
	return (
		<ScrollToTop>
			<ToastContainer />
			<header>
				<Navbar />
			</header>
			<Outlet />
			<Footer />
		</ScrollToTop>
	);
};

export default RootLayout;
