const video = document.querySelector('.viewer');
const toggle = document.querySelector('.toggle');
const progress = document.querySelector('.progress');
const progressFilled = document.querySelector('.progress__filled');
const ranges = document.querySelectorAll('input');
const skipButtons = document.querySelectorAll('[data-skip]');

// PLAY / PAUSE
function togglePlay() {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
}

// CHANGE BUTTON ICON
function updateButton() {
  toggle.textContent = video.paused ? '►' : '❚ ❚';
}

// UPDATE PROGRESS BAR
function handleProgress() {
  const percent = (video.currentTime / video.duration) * 100;
  progressFilled.style.width = percent + '%';
}

// SKIP FUNCTION
function skip() {
  video.currentTime += parseFloat(this.dataset.skip);
}

// VOLUME & SPEED
function handleRangeUpdate() {
  video[this.name] = this.value;
}

// CLICK ON PROGRESS BAR
function scrub(e) {
  const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
  video.currentTime = scrubTime;
}

// EVENTS
video.addEventListener('click', togglePlay);
video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);
video.addEventListener('timeupdate', handleProgress);

toggle.addEventListener('click', togglePlay);

ranges.forEach(range => range.addEventListener('change', handleRangeUpdate));

skipButtons.forEach(button => button.addEventListener('click', skip));

progress.addEventListener('click', scrub);