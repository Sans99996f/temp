const timeButtons = document.querySelectorAll('[data-time]');
const moodButtons = document.querySelectorAll('[data-mood]');
const modal = document.getElementById('modal');
const closeModalBtn = document.querySelector('.close');
const clickSound = document.getElementById('clickSound');
const fab = document.getElementById('theme-fab');
const panel = document.getElementById('theme-panel');

function playSound() {
  clickSound.currentTime = 0;
  clickSound.play().catch(() => {});
}

function setTime(time) {
  document.body.className = time;
  playSound();
  localStorage.setItem('spaceTime', time);
}

function setMood(mood) {
  document.body.classList.remove('calm', 'energetic', 'mysterious');
  document.body.classList.add(mood);
  playSound();
  localStorage.setItem('spaceMood', mood);
}

function autoSetTime() {
  const savedTime = localStorage.getItem('spaceTime');
  const savedMood = localStorage.getItem('spaceMood');
  const hour = new Date().getHours();
  let time = 'night';
  if (hour >= 6 && hour < 12) time = 'morning';
  else if (hour >= 12 && hour < 18) time = 'day';
  else if (hour >= 18 && hour < 22) time = 'evening';
  setTime(savedTime || time);
  if (savedMood) setMood(savedMood);
}

function closeModal() {
  modal.style.display = 'none';
  playSound();
}

if (!localStorage.getItem('spaceVisited')) {
  setTimeout(() => {
    modal.style.display = 'flex';
    localStorage.setItem('spaceVisited', 'true');
  }, 1000);
}

closeModalBtn?.addEventListener('click', closeModal);
window.addEventListener('click', e => { if (e.target === modal) closeModal(); });

// === Выдвижная панель тем ===
if (fab && panel) {
  fab.addEventListener('click', () => {
    panel.classList.toggle('open');
    playSound();
  });

  document.addEventListener('click', (e) => {
    if (!fab.contains(e.target) && !panel.contains(e.target) && panel.classList.contains('open')) {
      panel.classList.remove('open');
    }
  });

  panel.querySelectorAll('[data-time]').forEach(btn => {
    btn.addEventListener('click', () => {
      setTime(btn.dataset.time);
      panel.classList.remove('open');
    });
  });

  panel.querySelectorAll('[data-mood]').forEach(btn => {
    btn.addEventListener('click', () => {
      setMood(btn.dataset.mood);
      panel.classList.remove('open');
    });
  });
}

timeButtons.forEach(btn => btn.addEventListener('click', () => setTime(btn.dataset.time)));
moodButtons.forEach(btn => btn.addEventListener('click', () => setMood(btn.dataset.mood)));

const scrollElements = document.querySelectorAll('.animate-scroll');
const handleScroll = () => {
  scrollElements.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.8) {
      el.classList.add('visible');
    }
  });
};
window.addEventListener('scroll', handleScroll);

document.addEventListener('DOMContentLoaded', () => {
  autoSetTime();
  handleScroll();
});