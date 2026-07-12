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
	const shuffleBtn = document.querySelector("#shuffleBtn");
	const repeatBtn = document.querySelector("#repeatBtn");
	const progressTrack = document.querySelector("#progressTrack");
	const progressFill = document.querySelector("#progressFill");
	const currentTime = document.querySelector("#currentTime");
	const duration = document.querySelector("#duration");
	const volumeSlider = document.querySelector("#volumeSlider");
	const artistCards = document.querySelectorAll(".artist-card");
	const queueItems = document.querySelectorAll(".queue-item");
	const signalStatus = document.querySelector("#signalStatus");
	const systemLog = document.querySelector("#systemLog");
	const waveform = document.querySelector("#waveform");
	const playerModeLabel = document.querySelector("#playerModeLabel");
	const playerStatus = document.querySelector("#playerStatus");

	let currentIndex = 0;
	let isPlaying = false;
	let isShuffle = false;
	let isRepeat = false;

	function addLog(message) {
		if (!systemLog) {
			return;
		}

		const logItem = document.createElement("p");
		logItem.textContent = `> ${message}`;

		systemLog.prepend(logItem);

		const logItems = systemLog.querySelectorAll("p");

		if (logItems.length > 5) {
			logItems[logItems.length - 1].remove();
		}
	}

	function setPlayerStatus(mode, status) {
		if (playerModeLabel) {
			playerModeLabel.textContent = mode;
		}

		if (playerStatus) {
			playerStatus.textContent = status;
		}
	}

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
		queueItems.forEach((item) => item.classList.remove("active"));

		artistCards[currentIndex].classList.add("active");
		queueItems[currentIndex].classList.add("active");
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
		setPlayerStatus("READY", "STANDBY");

		if (signalStatus) {
			signalStatus.textContent = `${track.artist} Ready`;
		}

		addLog(`${track.artist} signal loaded`);
	}

	function activatePlayingVisuals() {
		discRing.classList.add("is-playing");
		waveform.classList.remove("is-paused");
	}

	function deactivatePlayingVisuals() {
		discRing.classList.remove("is-playing");
		waveform.classList.add("is-paused");
	}

	function playTrack() {
		audioPlayer.play()
			.then(() => {
				const track = tracks[currentIndex];

				isPlaying = true;
				playBtn.textContent = "Pause";

				activatePlayingVisuals();
				setPlayerStatus("ACTIVE", "ON AIR");

				if (signalStatus) {
					signalStatus.textContent = `${track.artist} Playing`;
				}

				addLog(`Now playing ${track.title}`);
			})
			.catch(() => {
				isPlaying = false;
				playBtn.textContent = "Play";

				deactivatePlayingVisuals();
				setPlayerStatus("ERROR", "NO AUDIO");

				if (signalStatus) {
					signalStatus.textContent = "Audio Blocked / Missing File";
				}

				addLog("Audio failed. Check file path or browser permission");
			});
	}

	function pauseTrack() {
		const track = tracks[currentIndex];

		audioPlayer.pause();

		isPlaying = false;
		playBtn.textContent = "Play";

		deactivatePlayingVisuals();
		setPlayerStatus("PAUSED", "STANDBY");

		if (signalStatus) {
			signalStatus.textContent = `${track.artist} Paused`;
		}

		addLog(`${track.artist} playback paused`);
	}

	function togglePlay() {
		if (isPlaying) {
			pauseTrack();
		} else {
			playTrack();
		}
	}

	function getRandomTrackIndex() {
		if (tracks.length <= 1) {
			return currentIndex;
		}

		let randomIndex = currentIndex;

		while (randomIndex === currentIndex) {
			randomIndex = Math.floor(Math.random() * tracks.length);
		}

		return randomIndex;
	}

	function selectTrack(index, shouldScrollToPlayer = true) {
		currentIndex = index;

		loadTrack(currentIndex);
		playTrack();

		if (shouldScrollToPlayer) {
			document.querySelector("#player").scrollIntoView({
				behavior: "smooth"
			});
		}
	}

	function nextTrack() {
		if (isShuffle) {
			currentIndex = getRandomTrackIndex();
		} else {
			currentIndex++;

			if (currentIndex >= tracks.length) {
				currentIndex = 0;
			}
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
		const trackDuration = audioPlayer.duration;

		if (!Number.isNaN(trackDuration)) {
			audioPlayer.currentTime = (clickPosition / trackWidth) * trackDuration;
		}
	}

	function changeVolume() {
		audioPlayer.volume = volumeSlider.value / 100;
		addLog(`Volume set to ${volumeSlider.value}%`);
	}

	function toggleShuffle() {
		isShuffle = !isShuffle;

		shuffleBtn.classList.toggle("is-active", isShuffle);

		if (isShuffle) {
			addLog("Shuffle mode enabled");
		} else {
			addLog("Shuffle mode disabled");
		}
	}

	function toggleRepeat() {
		isRepeat = !isRepeat;

		repeatBtn.classList.toggle("is-active", isRepeat);

		if (isRepeat) {
			addLog("Repeat mode enabled");
		} else {
			addLog("Repeat mode disabled");
		}
	}

	function handleTrackEnd() {
		if (isRepeat) {
			audioPlayer.currentTime = 0;
			playTrack();
			addLog("Repeating current track");
			return;
		}

		nextTrack();
	}

	function handleKeyboard(event) {
		const focusedElement = document.activeElement;
		const isTyping = focusedElement.tagName === "INPUT" || focusedElement.tagName === "TEXTAREA";

		if (isTyping) {
			return;
		}

		if (event.code === "Space") {
			event.preventDefault();
			togglePlay();
		}

		if (event.code === "ArrowRight") {
			nextTrack();
		}

		if (event.code === "ArrowLeft") {
			prevTrack();
		}

		if (event.key.toLowerCase() === "s") {
			toggleShuffle();
		}

		if (event.key.toLowerCase() === "r") {
			toggleRepeat();
		}
	}

	playBtn.addEventListener("click", togglePlay);
	nextBtn.addEventListener("click", nextTrack);
	prevBtn.addEventListener("click", prevTrack);
	shuffleBtn.addEventListener("click", toggleShuffle);
	repeatBtn.addEventListener("click", toggleRepeat);
	progressTrack.addEventListener("click", seekTrack);
	volumeSlider.addEventListener("input", changeVolume);
	document.addEventListener("keydown", handleKeyboard);

	audioPlayer.addEventListener("timeupdate", updateProgress);
	audioPlayer.addEventListener("ended", handleTrackEnd);

	discImage.addEventListener("error", () => {
		discImage.classList.add("is-hidden");
	});

	artistCards.forEach((card) => {
		card.addEventListener("click", () => {
			const selectedIndex = Number(card.dataset.index);
			selectTrack(selectedIndex, true);
		});
	});

	queueItems.forEach((item) => {
		item.addEventListener("click", () => {
			const selectedIndex = Number(item.dataset.index);
			selectTrack(selectedIndex, false);
			addLog(`Queue selected: ${tracks[selectedIndex].title}`);
		});
	});

	audioPlayer.volume = volumeSlider.value / 100;
	loadTrack(currentIndex);
	addLog("Keyboard shortcuts enabled");
}