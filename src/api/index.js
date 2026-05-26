const API_BASE = "https://rickandmortyapi.com/api";

async function fetchJSON(url) {
	const res = await fetch(url);
	if (!res.ok) {
		throw new Error(`HTTP ${res.status}: ${res.statusText}`);
	}
	return res.json();
}

export const fetchCharacters = (page = 1) =>
	fetchJSON(`${API_BASE}/character?page=${page}`);

export const getCharacter = (id) => fetchJSON(`${API_BASE}/character/${id}`);

export const fetchLocations = (page = 1) =>
	fetchJSON(`${API_BASE}/location?page=${page}`);

export const getLocation = (id) => fetchJSON(`${API_BASE}/location/${id}`);

export const fetchEpisodes = (page = 1) =>
	fetchJSON(`${API_BASE}/episode?page=${page}`);

export const getEpisode = (id) => fetchJSON(`${API_BASE}/episode/${id}`);
