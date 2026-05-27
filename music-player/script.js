const songs = [
  {
    title: "Ambient Pulse",
    artist: "Demo Track",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:12",
    colors: ["#6d5dfc", "#10a99a"],
  },
  {
    title: "Evening Drive",
    artist: "Demo Track",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "5:44",
    colors: ["#f05f57", "#c58a1f"],
  },
  {
    title: "Neon Skyline",
    artist: "Demo Track",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "5:02",
    colors: ["#22283a", "#6d5dfc"],
  },
];

const audio = document.querySelector("#audio");
const title = document.querySelector("#song-title");
const artist = document.querySelector("#song-artist");
const currentTime = document.querySelector("#current-time");
const duration = document.querySelector("#duration");
const progress = document.querySelector("#progress");
const playButton = document.querySelector("#play");
const prevButton = document.querySelector("#prev");
const nextButton = document.querySelector("#next");
const restartButton = document.querySelector("#restart");
const autoplayToggle = document.querySelector("#autoplay");
const volume = document.querySelector("#volume");
const volumeValue = document.querySelector("#volume-value");
const playlist = document.querySelector("#playlist");
const songCount = document.querySelector("#song-count");
const albumArt = document.querySelector("#album-art");
const albumInitial = document.querySelector("#album-initial");

let activeSong = 0;
let isPlaying = false;

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function loadSong(index) {
  const song = songs[index];

  activeSong = index;
  audio.src = song.src;
  title.textContent = song.title;
  artist.textContent = song.artist;
  duration.textContent = song.duration;
  currentTime.textContent = "0:00";
  progress.value = 0;
  albumInitial.textContent = song.title.charAt(0);
  albumArt.style.background = `linear-gradient(135deg, ${song.colors[0]}, ${song.colors[1]})`;
  updatePlaylist();
}

function playSong() {
  audio.play();
  isPlaying = true;
  playButton.textContent = "⏸";
  playButton.setAttribute("aria-label", "Pause song");
  albumArt.classList.add("is-playing");
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playButton.textContent = "▶";
  playButton.setAttribute("aria-label", "Play song");
  albumArt.classList.remove("is-playing");
}

function togglePlay() {
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
}

function nextSong() {
  loadSong((activeSong + 1) % songs.length);

  if (isPlaying || autoplayToggle.checked) {
    playSong();
  }
}

function previousSong() {
  loadSong((activeSong - 1 + songs.length) % songs.length);

  if (isPlaying) {
    playSong();
  }
}

function updateProgress() {
  if (!audio.duration) {
    return;
  }

  progress.value = (audio.currentTime / audio.duration) * 100;
  currentTime.textContent = formatTime(audio.currentTime);
  duration.textContent = formatTime(audio.duration);
}

function updateLoadedDuration() {
  if (!audio.duration) {
    return;
  }

  songs[activeSong].duration = formatTime(audio.duration);
  duration.textContent = songs[activeSong].duration;
  renderPlaylist();
  updatePlaylist();
}

function seekSong() {
  if (!audio.duration) {
    return;
  }

  audio.currentTime = (progress.value / 100) * audio.duration;
}

function restartSong() {
  audio.currentTime = 0;
  updateProgress();

  if (!isPlaying) {
    playSong();
  }
}

function updateVolume() {
  audio.volume = volume.value / 100;
  volumeValue.textContent = `${volume.value}%`;
}

function updatePlaylist() {
  const items = Array.from(document.querySelectorAll(".playlist-item"));

  items.forEach((item, index) => {
    item.classList.toggle("active", index === activeSong);
  });
}

function renderPlaylist() {
  songCount.textContent = `${songs.length} songs`;
  playlist.innerHTML = songs
    .map(
      (song, index) => `
        <button class="playlist-item" type="button" data-index="${index}">
          <span class="playlist-thumb">${song.title.charAt(0)}</span>
          <span>
            <span class="playlist-title">${song.title}</span>
            <span class="playlist-artist">${song.artist}</span>
          </span>
          <span class="playlist-duration">${song.duration}</span>
        </button>
      `
    )
    .join("");
}

playButton.addEventListener("click", togglePlay);
nextButton.addEventListener("click", nextSong);
prevButton.addEventListener("click", previousSong);
restartButton.addEventListener("click", restartSong);
audio.addEventListener("timeupdate", updateProgress);
audio.addEventListener("loadedmetadata", updateLoadedDuration);
progress.addEventListener("input", seekSong);
volume.addEventListener("input", updateVolume);

audio.addEventListener("ended", () => {
  if (autoplayToggle.checked) {
    nextSong();
  } else {
    pauseSong();
  }
});

playlist.addEventListener("click", (event) => {
  const item = event.target.closest(".playlist-item");

  if (!item) {
    return;
  }

  loadSong(Number(item.dataset.index));
  playSong();
});

document.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    event.preventDefault();
    togglePlay();
  }

  if (event.key === "ArrowRight") {
    nextSong();
  }

  if (event.key === "ArrowLeft") {
    previousSong();
  }
});

renderPlaylist();
loadSong(activeSong);
updateVolume();
