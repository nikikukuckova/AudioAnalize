document.addEventListener("DOMContentLoaded", () => {
  const audio = document.getElementById("audioPlayer");
  const playBtn = document.getElementById("playBtn");
  const seekBar = document.getElementById("seekBar");
  const currentTimeEl = document.getElementById("currentTime");
  const durationEl = document.getElementById("duration");

  function formatTime(seconds) {
    if (isNaN(seconds) || !isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  audio.addEventListener("loadedmetadata", () => {
    durationEl.textContent = formatTime(audio.duration);
    seekBar.max = audio.duration;
  });

  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", () => {
    playBtn.textContent = "Pause";
  });

  audio.addEventListener("pause", () => {
    playBtn.textContent = "Play";
  });

  audio.addEventListener("timeupdate", () => {
    currentTimeEl.textContent = formatTime(audio.currentTime);
    if (audio.duration) {
      seekBar.value = audio.currentTime;
    }
  });

  seekBar.addEventListener("input", () => {
    audio.currentTime = seekBar.value;
  });

  audio.addEventListener("ended", () => {
    playBtn.textContent = "Play";
    seekBar.value = 0;
    currentTimeEl.textContent = "0:00";
  });

  const playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      playBtn.textContent = "Play";
    });
  }
});