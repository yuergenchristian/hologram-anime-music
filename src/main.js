import { tracks } from "./data/tracks.js";
import { setupAudioPlayer } from "./scripts/audioPlayer.js";
import { applyTheme } from "./scripts/themeController.js";
import { setupVisualEffects } from "./scripts/visualizer.js";

import "./styles/base.css";
import "./styles/layout.css";
import "./styles/hologram.css";
import "./styles/player.css";
import "./styles/responsive.css";

const app = document.querySelector("#app");

const artistCardsHTML = tracks.map((track, index) => {
	return `
		<button class="artist-card ${track.id} ${index === 0 ? "active" : ""}" data-index="${index}">
			<div class="hud-corners">
				<span></span>
				<span></span>
				<span></span>
				<span></span>
			</div>
			
			<span class="artist-number">${track.number}</span>
			
			<div class="artist-image-frame">
				<img src="${track.image}" alt="${track.artist}" />
				<div class="artist-image-fallback">${track.symbol}</div>
			</div>
			
			<h3>${track.artist}</h3>
			<p>${track.description}</p>
			
			<div class="artist-scan-text">${track.alias}</div>
		</button>
	`;
}).join("");

app.innerHTML = `
	<div class="site-shell">
		<div class="arena-bg"></div>
		<div class="scanline"></div>
		<div class="grid-bg"></div>
		<div class="particle-field" id="particleField"></div>
		
		<header class="topbar">
			<div class="brand">
				<span class="brand-icon">◇</span>
				
				<div>
					<p class="eyebrow">GTV Hologram System</p>
					<h1>Anime Music Terminal</h1>
				</div>
			</div>
			
			<nav class="nav-links">
				<a href="#artists">Artists</a>
				<a href="#player">Player</a>
				<a href="#system">System</a>
			</nav>
		</header>
		
		<main class="hero">
			<section class="hero-panel">
				<p class="eyebrow">Now Initializing</p>
				
				<h2 class="glitch-title" data-text="Four songs. Four signals. One hologram stage.">
					Four songs. Four signals. One hologram stage.
				</h2>
				
				<p class="hero-description">
					A game UI inspired anime music website featuring rotating artist profiles,
					neon panels, local music playback, and animated hologram effects.
				</p>
				
				<div class="hero-actions">
					<a href="#artists" class="primary-button">Enter Terminal</a>
					<a href="#player" class="ghost-button">Open Player</a>
				</div>
			</section>
			
			<section class="status-panel" id="system">
				<div class="status-header">
					<p class="eyebrow">System Status</p>
					<span class="live-dot"></span>
				</div>
				
				<div class="status-grid">
					<div>
						<span>Mode</span>
						<strong>Hologram UI</strong>
					</div>
					
					<div>
						<span>Tracks</span>
						<strong>${String(tracks.length).padStart(2, "0")}</strong>
					</div>
					
					<div>
						<span>Signal</span>
						<strong id="signalStatus">Online</strong>
					</div>
					
					<div>
						<span>Theme</span>
						<strong id="themeStatus">${tracks[0].artist}</strong>
					</div>
				</div>
			</section>
		</main>
		
		<section class="artist-section" id="artists">
			<div class="section-heading">
				<p class="eyebrow">Character Signals</p>
				<h2>Select Artist Profile</h2>
			</div>
			
			<div class="artist-grid">
				${artistCardsHTML}
			</div>
		</section>
		
		<section class="player-section" id="player">
			<div class="player-card">
				<div class="disc-zone">
					<div class="disc-ring" id="discRing">
						<div class="disc-face">
							<img id="discImage" src="${tracks[0].image}" alt="${tracks[0].artist}" />
							<span id="discFallback">${tracks[0].symbol}</span>
						</div>
					</div>
				</div>
				
				<div class="track-info">
					<p class="eyebrow">Current Track</p>
					<h2 id="trackTitle">${tracks[0].title}</h2>
					<p id="trackArtist">${tracks[0].alias}</p>

					<audio id="audioPlayer" preload="metadata"></audio>

					<div class="time-row">
						<span id="currentTime">0:00</span>
						<span id="duration">0:00</span>
					</div>
					
					<div class="progress-track" id="progressTrack">
						<div class="progress-fill" id="progressFill"></div>
					</div>
					
					<div class="player-buttons">
						<button id="prevBtn">Prev</button>
						<button id="playBtn" class="main-play">Play</button>
						<button id="nextBtn">Next</button>
					</div>

					<div class="volume-control">
						<span>Volume</span>
						<input id="volumeSlider" type="range" min="0" max="100" value="80" />
					</div>
				</div>
			</div>
		</section>
	</div>
`;

applyTheme(tracks[0]);
setupAudioPlayer(tracks);
setupVisualEffects();