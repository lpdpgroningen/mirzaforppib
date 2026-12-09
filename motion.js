if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('motion-entered');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.15 });

  document.querySelectorAll('.candidate-intro, .cv, .vision blockquote, .mission li, .pillar-list li, #feedback-form')
    .forEach((element) => observer.observe(element));
}

const motionToggle = document.querySelector('#graphic-motion-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (motionToggle) {
  const page = document.documentElement;
  page.classList.add('graphic-motion');

  function updateMotionControl() {
    motionToggle.hidden = reducedMotion.matches;
  }

  updateMotionControl();
  reducedMotion.addEventListener('change', updateMotionControl);

  motionToggle.addEventListener('click', () => {
    const paused = page.classList.toggle('motion-paused');
    const label = paused ? siteText("Lanjutkan animasi") : siteText("Jeda animasi");
    motionToggle.setAttribute("aria-label", label);
    motionToggle.title = label;
  });
}
