// East Ridge Consulting Group — interactions

// Capture mode for automated full-page screenshots (?capture)
if (location.search.includes('capture')) {
  document.documentElement.classList.add('capture');
}

// Solid nav after scrolling past the hero top
const nav = document.getElementById('siteNav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Scroll-reveal
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = document.querySelectorAll('.reveal');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('visible'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => io.observe(el));
}

// Count-up stats
const counters = document.querySelectorAll('.stat-value[data-count]');
const animateCount = (el) => {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1400;
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
if (reduceMotion || !('IntersectionObserver' in window)) {
  counters.forEach((el) => (el.textContent = el.dataset.count));
} else {
  const cio = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animateCount(e.target);
          cio.unobserve(e.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((el) => cio.observe(el));
}

// Gentle parallax on the story background
const storyBg = document.querySelector('.story-bg');
if (storyBg && !reduceMotion) {
  const story = document.getElementById('story');
  window.addEventListener(
    'scroll',
    () => {
      const rect = story.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        storyBg.style.transform = `translateY(${(progress - 0.5) * 60}px)`;
      }
    },
    { passive: true }
  );
}

// Contact form: send in the background and show the result under the form instead of
// navigating to the Apps Script page. The script answers with JSON when format=json is sent.
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
if (form && statusEl && window.fetch) {
  const showStatus = (html, isError) => {
    statusEl.innerHTML = html;
    statusEl.classList.toggle('error', !!isError);
    statusEl.hidden = false;
  };
  const fallback = 'Please try again, or email us at <a href="mailto:contact@theeastridge.com">contact@theeastridge.com</a>.';

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const data = new FormData(form);
    if (!data.get('cf-turnstile-response')) {
      showStatus('Please wait a moment for the security check above the button to finish, then send again.', true);
      return;
    }
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    statusEl.hidden = true;

    const params = new URLSearchParams(data);
    params.set('format', 'json');
    try {
      const res = await fetch(`${form.action}?${params.toString()}`, { method: 'GET', redirect: 'follow' });
      const out = await res.json();
      if (out.ok) {
        form.reset();
        showStatus('Thank you! Your message has been received. Someone from our team will be in touch soon.');
      } else {
        showStatus(`Sorry, we couldn't verify your message. ${fallback}`, true);
      }
    } catch (err) {
      showStatus(`Sorry, something went wrong sending your message. ${fallback}`, true);
    } finally {
      button.disabled = false;
      if (window.turnstile) window.turnstile.reset();  // tokens are single-use
    }
  });
}
