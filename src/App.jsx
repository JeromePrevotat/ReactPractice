import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Root from "./components/Root";
import Home from "./pages/Home";
import Favorite from "./pages/Favorites";

const router = createBrowserRouter([
	{
		path: "/",
		element: <Root />,
		children: [
			{ path: "/", element: <Home /> },
			{ path: "/favorites", element: <Favorite /> },
		],
	},
]);

function App() {
	return (
		<>
			<RouterProvider router={router} />
		</>
	);
}

export default App;
