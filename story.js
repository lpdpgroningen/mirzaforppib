const storySlides = Array.from(document.querySelectorAll('[data-story-slide]'));
const storyButtons = Array.from(document.querySelectorAll('[data-story-index]'));
const storyControls = document.querySelector('#story-controls');
const storyCount = document.querySelector('#story-count');
const storyStatus = document.querySelector('#story-status');
const shareInput = document.querySelector('#story-link');
let activeSlide = 0;

function showSlide(index, announce = true) {
  activeSlide = (index + storySlides.length) % storySlides.length;

  for (const [position, slide] of storySlides.entries()) {
    const active = position === activeSlide;
    slide.hidden = !active;
    storyButtons[position].setAttribute('aria-current', String(active));
  }

  storyCount.textContent = (activeSlide + 1) + ' / ' + storySlides.length;
  if (announce) {
    const title = storySlides[activeSlide].querySelector('h3').textContent;
    storyStatus.textContent = 'Slide ' + (activeSlide + 1) + ' dari ' + storySlides.length + '. ' + title;
  }
}

for (const [position, button] of storyButtons.entries()) {
  button.addEventListener('click', () => showSlide(position));
}

document.querySelector('#story-prev').addEventListener('click', () => showSlide(activeSlide - 1));
document.querySelector('#story-next').addEventListener('click', () => showSlide(activeSlide + 1));
document.querySelector('#story-share').addEventListener('click', async () => {
  const url = new URL('#perkenalan', location.href);
  try {
    await navigator.clipboard.writeText(url.href);
    storyStatus.textContent = 'Tautan perkenalan disalin.';
  } catch {
    shareInput.value = url.href;
    document.querySelector('#story-link-wrap').hidden = false;
    shareInput.focus();
    shareInput.select();
    storyStatus.textContent = 'Salin tautan perkenalan dari kolom di bawah.';
  }
});

showSlide(0, false);
document.querySelector('#story-slides').classList.add('is-interactive');
storyControls.hidden = false;
