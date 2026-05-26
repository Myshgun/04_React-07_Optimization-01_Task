import { useState, useEffect, useRef, Suspense } from "react";
import { Link, Outlet } from "react-router";
import { fetchCharacters } from "../../api";

export const Heroes = () => {
	const [heroes, setHeroes] = useState([]);
	const [page, setPage] = useState(1);
	const [hasMore, setHasMore] = useState(true);
	const [loading, setLoading] = useState(false);
	const sentinelRef = useRef(null);

	useEffect(() => {
		let cancelled = false;
		setLoading(true); // eslint-disable-line react-hooks/set-state-in-effect
		fetchCharacters(page)
			.then((data) => {
				if (cancelled) return;
				setHeroes((prev) => [...prev, ...data.results]);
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
				{heroes.map((hero) => (
					<li key={hero.id}>
						<Link to={String(hero.id)}>{hero.name}</Link>
					</li>
				))}
			</ul>
			{loading && <p>Загрузка...</p>}
			<div ref={sentinelRef} style={{ height: 1 }} />
			<Suspense fallback={<p>Загрузка героя...</p>}>
				<Outlet />
			</Suspense>
		</>
	);
};
