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

const queueItemsHTML = tracks.map((track, index) => {
	return `
		<button class="queue-item ${index === 0 ? "active" : ""}" data-index="${index}">
			<span class="queue-number">${track.number}</span>
			
			<div class="queue-info">
				<strong>${track.title}</strong>
				<small>${track.alias}</small>
			</div>
			
			<span class="queue-signal"></span>
		</button>
	`;
}).join("");

app.innerHTML = `
	<div class="site-shell">
		<div class="arena-bg"></div>
		<div class="scanline"></div>
		<div class="grid-bg"></div>
		<div class="particle-field" id="particleField"></div>

		<aside class="side-hud">
			<span>GTV-04</span>
			<div></div>
			<span>NEON SIGNAL ONLINE</span>
		</aside>
		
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
				<div class="panel-lines"></div>

				<div class="hero-kicker-row">
				<p class="eyebrow">Now Initializing</p>
					<span>ACCESS LEVEL: LISTENER</span>
				</div>
				
				<h2 class="glitch-title" data-text="Four songs. Four signals. One hologram stage.">
					Four songs. Four signals. One hologram stage.
				</h2>
				
				<p class="hero-description">
					A game UI inspired anime music website featuring rotating artist profiles,
					neon panels, local music playback, and animated hologram effects.
				</p>

				<div class="command-chips">
					<span>LOCAL AUDIO</span>
					<span>CHARACTER THEME</span>
					<span>ROTATING DISC</span>
					<span>HUD INTERFACE</span>
				</div>
				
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

				<div class="system-log" id="systemLog">
					<p>> Audio core connected</p>
					<p>> Hologram layer stable</p>
					<p>> Awaiting character signal</p>
				</div>
			</section>
		</main>
		
		<section class="artist-section" id="artists">
			<div class="section-heading advanced-heading">
				<div>
					<p class="eyebrow">Character Signals</p>
					<h2>Select Artist Profile</h2>
				</div>

				<span>04 AVAILABLE UNITS</span>
			</div>
			
			<div class="artist-grid">
				${artistCardsHTML}
			</div>
		</section>
		
		<section class="player-section" id="player">
			<div class="section-heading advanced-heading">
				<div>
					<p class="eyebrow">Music Console</p>
					<h2>Playback Terminal</h2>
				</div>

				<span>MANUAL CONTROL ENABLED</span>
			</div>

			<div class="player-card">
				<div class="player-decoration">
					<span></span>
					<span></span>
					<span></span>
				</div>

				<div class="disc-zone">
					<div class="disc-ring" id="discRing">
						<div class="disc-face">
							<img id="discImage" src="${tracks[0].image}" alt="${tracks[0].artist}" />
							<span id="discFallback">${tracks[0].symbol}</span>
						</div>
					</div>
				</div>
				
				<div class="track-info">
					<div class="track-header">
						<div>
							<p class="eyebrow">Current Track</p>
							<h2 id="trackTitle">${tracks[0].title}</h2>
							<p id="trackArtist">${tracks[0].alias}</p>
						</div>

						<div class="track-badge">
							<span id="playerModeLabel">READY</span>
							<strong id="playerStatus">STANDBY</strong>
						</div>
					</div>

					<audio id="audioPlayer" preload="metadata"></audio>

					<div class="waveform is-paused" id="waveform">
						<span></span>
						<span></span>
						<span></span>
						<span></span>
						<span></span>
						<span></span>
						<span></span>
						<span></span>
						<span></span>
						<span></span>
						<span></span>
						<span></span>
					</div>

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
						<button id="shuffleBtn">Shuffle</button>
						<button id="repeatBtn">Repeat</button>
					</div>

					<p class="shortcut-hint">
						Space: Play/Pause • ← Previous • → Next • S: Shuffle • R: Repeat
					</p>

					<div class="volume-control">
						<span>Volume</span>
						<input id="volumeSlider" type="range" min="0" max="100" value="30
						" />
					</div>
				</div>

				<aside class="queue-panel">
					<div class="queue-header">
						<div>
							<p class="eyebrow">Playlist Queue</p>
							<h3>Signal List</h3>
						</div>

						<span>${String(tracks.length).padStart(2, "0")}</span>
					</div>

					<div class="queue-list" id="queueList">
						${queueItemsHTML}
					</div>
				</aside>
			</div>
		</section>
	</div>
`;

applyTheme(tracks[0]);
setupAudioPlayer(tracks);
setupVisualEffects();