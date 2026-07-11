export function applyTheme(track) {
	document.documentElement.style.setProperty("--accent", track.accent);
	document.documentElement.style.setProperty("--accent-glow", track.glow);

	const themeStatus = document.querySelector("#themeStatus");

	if (themeStatus) {
		themeStatus.textContent = track.artist;
	}
}