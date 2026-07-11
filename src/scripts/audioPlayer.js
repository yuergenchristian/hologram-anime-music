import { applyTheme } from "./themeController.js";

export function setupAudioPlayer(tracks) {
	const audioPlayer = document.querySelector("#audioPlayer");
	const trackTitle = document.querySelector("#trackTitle");
	const trackArtist = document.querySelector("#trackArtist");
	const discImage = document.querySelector("#discImage");
	const discFallback = document.querySelector("#discFallback");
	const discRing = document.querySelector("#discRing");
	const playBtn = document.querySelector("#playBtn");
	const prevBtn = document.querySelector("#prevBtn");
	const nextBtn = document.querySelector("#nextBtn");
	const progressTrack = document.querySelector("#progressTrack");
	const progressFill = document.querySelector("#progressFill");
	const currentTime = document.querySelector("#currentTime");
	const duration = document.querySelector("#duration");
	const volumeSlider = document.querySelector("#volumeSlider");
	const artistCards = document.querySelectorAll(".artist-card");
	const signalStatus = document.querySelector("#signalStatus");

	let currentIndex = 0;
	let isPlaying = false;

	function formatTime(seconds) {
		if (Number.isNaN(seconds)) {
			return "0:00";
		}

		const minutes = Math.floor(seconds / 60);
		const remainingSeconds = Math.floor(seconds % 60);

		if (remainingSeconds < 10) {
			return `${minutes}:0${remainingSeconds}`;
		}

		return `${minutes}:${remainingSeconds}`;
	}

	function updateActiveCard() {
		artistCards.forEach((card) => card.classList.remove("active"));
		artistCards[currentIndex].classList.add("active");
	}

	function loadTrack(index) {
		const track = tracks[index];

		trackTitle.textContent = track.title;
		trackArtist.textContent = track.alias;
		discFallback.textContent = track.symbol;

		discImage.classList.remove("is-hidden");
		discImage.src = track.image;
		discImage.alt = track.artist;

		audioPlayer.src = track.audio;

		progressFill.style.width = "0%";
		currentTime.textContent = "0:00";
		duration.textContent = "0:00";

		applyTheme(track);
		updateActiveCard();

		if (signalStatus) {
			signalStatus.textContent = `${track.artist} Ready`;
		}
	}

	function playTrack() {
		audioPlayer.play()
			.then(() => {
				isPlaying = true;
				playBtn.textContent = "Pause";
				discRing.classList.add("is-playing");
			})
			.catch(() => {
				isPlaying = false;
				playBtn.textContent = "Play";

				if (signalStatus) {
					signalStatus.textContent = "Audio Blocked / Missing File";
				}
			});
	}

	function pauseTrack() {
		audioPlayer.pause();

		isPlaying = false;
		playBtn.textContent = "Play";
		discRing.classList.remove("is-playing");
	}

	function togglePlay() {
		if (isPlaying) {
			pauseTrack();
		} else {
			playTrack();
		}
	}

	function nextTrack() {
		currentIndex++;

		if (currentIndex >= tracks.length) {
			currentIndex = 0;
		}

		loadTrack(currentIndex);
		playTrack();
	}

	function prevTrack() {
		currentIndex--;

		if (currentIndex < 0) {
			currentIndex = tracks.length - 1;
		}

		loadTrack(currentIndex);
		playTrack();
	}

	function updateProgress() {
		const progressPercent = (audioPlayer.currentTime / audioPlayer.duration) * 100;

		if (!Number.isNaN(progressPercent)) {
			progressFill.style.width = `${progressPercent}%`;
		}

		currentTime.textContent = formatTime(audioPlayer.currentTime);
		duration.textContent = formatTime(audioPlayer.duration);
	}

	function seekTrack(event) {
		const trackWidth = progressTrack.clientWidth;
		const clickPosition = event.offsetX;
		const duration = audioPlayer.duration;

		if (!Number.isNaN(duration)) {
			audioPlayer.currentTime = (clickPosition / trackWidth) * duration;
		}
	}

	function changeVolume() {
		audioPlayer.volume = volumeSlider.value / 100;
	}

	playBtn.addEventListener("click", togglePlay);
	nextBtn.addEventListener("click", nextTrack);
	prevBtn.addEventListener("click", prevTrack);
	progressTrack.addEventListener("click", seekTrack);
	volumeSlider.addEventListener("input", changeVolume);

	audioPlayer.addEventListener("timeupdate", updateProgress);
	audioPlayer.addEventListener("ended", nextTrack);

	discImage.addEventListener("error", () => {
		discImage.classList.add("is-hidden");
	});

	artistCards.forEach((card) => {
		card.addEventListener("click", () => {
			currentIndex = Number(card.dataset.index);

			loadTrack(currentIndex);
			playTrack();

			document.querySelector("#player").scrollIntoView({
				behavior: "smooth"
			});
		});
	});

	audioPlayer.volume = volumeSlider.value / 100;
	loadTrack(currentIndex);
}