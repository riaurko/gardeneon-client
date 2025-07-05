import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import LoginPage from "../pages/LoginPage";
import HomePage from "../pages/HomePage";
import SignUpPage from "../pages/SignUpPage";
import ShareTipPage from "../pages/ShareTipPage";
import BrowseTipsPage from "../pages/BrowseTipsPage";
import TipDetails from "../pages/TipDetails";
import ExploreGardeners from "../pages/ExploreGardeners";
import UpdateTip from "../pages/UpdateTip";
import PrivateRoute from "./PrivateRoute";
import MyTipsPage from "../pages/MyTipsPage";

const router = createBrowserRouter([
	{
		path: "/",
		Component: RootLayout,
		children: [
			{
				index: true,
				Component: HomePage,
			},
			{
				path: "/login",
				Component: LoginPage,
			},
			{
				path: "/signup",
				Component: SignUpPage,
			},
			{
				path: "/gardeners",
				Component: ExploreGardeners,
			},
			{
				path: "/tips",
				Component: BrowseTipsPage,
			},
			{
				path: "/tips/mine",
				element: (
					<PrivateRoute>
						<MyTipsPage></MyTipsPage>
					</PrivateRoute>
				),
			},
			{
				path: "/tip/create",
				element: (
					<PrivateRoute>
						<ShareTipPage></ShareTipPage>
					</PrivateRoute>
				),
			},
			{
				path: "/tip/details/:id",
				element: (
					<PrivateRoute>
						<TipDetails></TipDetails>
					</PrivateRoute>
				),
				loader: () => fetch(`http://localhost:5100/tips`),
			},
			{
				path: "/tip/update/:id",
				element: (
					<PrivateRoute>
						<UpdateTip></UpdateTip>
					</PrivateRoute>
				),
				loader: () => fetch(`http://localhost:5100/tips`),
			},
		],
	},
]);

export default router;
