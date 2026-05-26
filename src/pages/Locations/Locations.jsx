import { useState, useEffect, useRef, Suspense } from "react";
import { Link, Outlet } from "react-router";
import { fetchLocations } from "../../api";

export const Locations = () => {
	const [locations, setLocations] = useState([]);
	const [page, setPage] = useState(1);
	const [hasMore, setHasMore] = useState(true);
	const [loading, setLoading] = useState(false);
	const sentinelRef = useRef(null);

	useEffect(() => {
		let cancelled = false;
		setLoading(true); // eslint-disable-line react-hooks/set-state-in-effect
		fetchLocations(page)
			.then((data) => {
				if (cancelled) return;
				setLocations((prev) => [...prev, ...data.results]);
				setHasMore(data.info.next !== null);
			})
			.finally(() => {
				if (!cancelled) setLoading(false);
			});
		return () => {
			cancelled = true;
		};
	}, [page]);

	useEffect(() => {
		if (!sentinelRef.current) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting && hasMore && !loading) {
					setPage((prev) => prev + 1);
				}
			},
			{ threshold: 0.1 },
		);
		observer.observe(sentinelRef.current);
		return () => observer.disconnect();
	}, [hasMore, loading]);

	return (
		<>
			<ul>
				{locations.map((location) => (
					<li key={location.id}>
						<Link to={String(location.id)}>{location.name}</Link>
					</li>
				))}
			</ul>
			{loading && <p>Загрузка...</p>}
			<div ref={sentinelRef} style={{ height: 1 }} />
			<Suspense fallback={<p>Загрузка локации...</p>}>
				<Outlet />
			</Suspense>
		</>
	);
};
