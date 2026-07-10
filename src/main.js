import "./styles/base.css";
import "./styles/layout.css";
import "./styles/hologram.css";
import "./styles/player.css";
import "./styles/responsive.css";

const app = document.querySelector("#app");

app.innerHTML = `
	<div class="site-shell">
		<div class="scanline"></div>
		<div class="grid-bg"></div>
		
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
				
				<h2>Four songs. Four signals. One hologram stage.</h2>
				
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
						<strong>04</strong>
					</div>
					
					<div>
						<span>Signal</span>
						<strong>Online</strong>
					</div>
					
					<div>
						<span>Theme</span>
						<strong>Neon Arena</strong>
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
				<button class="artist-card hu-tao active">
					<span class="artist-number">01</span>
					<div class="artist-orb">胡</div>
					<h3>Hu Tao</h3>
					<p>Fire ghost rhythm with red glitch energy.</p>
				</button>
				
				<button class="artist-card nahida">
					<span class="artist-number">02</span>
					<div class="artist-orb">纳</div>
					<h3>Nahida</h3>
					<p>Digital nature pulse with green dream signals.</p>
				</button>
				
				<button class="artist-card furina">
					<span class="artist-number">03</span>
					<div class="artist-orb">水</div>
					<h3>Furina</h3>
					<p>Blue stage performance with water DJ energy.</p>
				</button>
				
				<button class="artist-card citlali">
					<span class="artist-number">04</span>
					<div class="artist-orb">星</div>
					<h3>Citlali</h3>
					<p>Purple dream frequency with sleepy starlight.</p>
				</button>
			</div>
		</section>
		
		<section class="player-section" id="player">
			<div class="player-card">
				<div class="disc-zone">
					<div class="disc-ring">
						<div class="disc-face">♪</div>
					</div>
				</div>
				
				<div class="track-info">
					<p class="eyebrow">Current Track</p>
					<h2>Ghost Flame Signal</h2>
					<p>Hu Tao.exe</p>
					
					<div class="progress-track">
						<div class="progress-fill"></div>
					</div>
					
					<div class="player-buttons">
						<button>Prev</button>
						<button class="main-play">Play</button>
						<button>Next</button>
					</div>
				</div>
			</div>
		</section>
	</div>
`;