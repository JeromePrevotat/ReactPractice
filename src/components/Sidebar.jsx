import { useEffect, useState, useRef, memo } from "react";

// function Sidebar() {
// 	const [dummyLoading, setDummyLoading] = useState({
// 		loading: true,
// 		data: null,
// 		error: null,
// 	});
// 	const timeoutId = useRef(null);
// 	const startDummyLoading = () => {
// 		setDummyLoading({ loading: true, data: null, error: null });
// 	};
// 	useEffect(() => {
// 		if (dummyLoading.loading === true) {
// 			timeoutId.current = setTimeout(() => {
// 				setDummyLoading({
// 					loading: false,
// 					data: "Dummy Data",
// 					error: null,
// 				});
// 				console.log("Dummy loading finished");
// 			}, 2000);
// 		}
// 		return () => {
// 			clearTimeout(timeoutId.current);
// 		};
// 	}, [dummyLoading]);
// 	console.log("rendered");
// 	return (
// 		<>
// 			<aside className="sidebar">
// 				<h2>Sidebar</h2>
// 				<button onClick={startDummyLoading}>
// 					Start Dummy Function
// 				</button>
// 				{dummyLoading.loading && <p>Loading...</p>}
// 				<ul>
// 					<li>Link 1</li>
// 					<li>Link 2</li>
// 					<li>Link 3</li>
// 				</ul>
// 			</aside>
// 		</>
// 	);
// }

const Sidebar = memo(function Sidebar() {
	const [dummyLoading, setDummyLoading] = useState({
		loading: true,
		data: null,
		error: null,
	});
	const timeoutId = useRef(null);
	const startDummyLoading = () => {
		setDummyLoading({ loading: true, data: null, error: null });
	};
	useEffect(() => {
		if (dummyLoading.loading === true) {
			timeoutId.current = setTimeout(() => {
				setDummyLoading({
					loading: false,
					data: "Dummy Data",
					error: null,
				});
				console.log("Dummy loading finished");
			}, 2000);
		}
		return () => {
			clearTimeout(timeoutId.current);
		};
	}, [dummyLoading]);
	console.log("rendered");
	return (
		<>
			<aside className="sidebar">
				<h2>Sidebar</h2>
				<button onClick={startDummyLoading}>
					Start Dummy Function
				</button>
				{dummyLoading.loading && <p>Loading...</p>}
				<ul>
					<li>Link 1</li>
					<li>Link 2</li>
					<li>Link 3</li>
				</ul>
			</aside>
		</>
	);
});

export default Sidebar;
