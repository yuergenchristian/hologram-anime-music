export function setupVisualEffects() {
	const particleField = document.querySelector("#particleField");

	if (!particleField) {
		return;
	}

	for (let i = 0; i < 42; i++) {
		const particle = document.createElement("span");

		const size = Math.floor(Math.random() * 4) + 2;
		const left = Math.floor(Math.random() * 100);
		const delay = Math.random() * 8;
		const duration = Math.random() * 8 + 7;

		particle.style.width = `${size}px`;
		particle.style.height = `${size}px`;
		particle.style.left = `${left}%`;
		particle.style.animationDelay = `${delay}s`;
		particle.style.animationDuration = `${duration}s`;

		particleField.appendChild(particle);
	}
}