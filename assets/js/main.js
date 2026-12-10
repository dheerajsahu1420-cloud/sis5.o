// SIH 5.0 - small enhancements: mobile menu, photo slider, problem statement filter, form notices.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Photo slider
  document.querySelectorAll('[data-slider]').forEach(slider => {
    const slides = [...slider.querySelectorAll('.slide')];
    const dotsBox = slider.querySelector('.slider-dots');
    if (slides.length < 2) return;
    let current = 0;
    const dots = slides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `Show photo ${i + 1} of ${slides.length}`);
      b.addEventListener('click', () => show(i));
      dotsBox.appendChild(b);
      return b;
    });
    function show(i) {
      slides[current].classList.remove('is-active');
      current = (i + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      dots.forEach((d, n) => d.setAttribute('aria-current', String(n === current)));
    }
    slider.querySelector('.prev').addEventListener('click', () => show(current - 1));
    slider.querySelector('.next').addEventListener('click', () => show(current + 1));
    show(0);
  });

  // Problem statement search and filter
  const list = document.getElementById('ps-list');
  if (list) {
    const form = document.getElementById('problem-filter');
    const search = document.getElementById('ps-search');
    const domain = document.getElementById('ps-domain');
    const count = document.getElementById('ps-count');
    const empty = document.getElementById('ps-empty');
    const cards = [...list.children];
    const apply = () => {
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      cards.forEach(card => {
        const ok = (!domain.value || card.dataset.domain === domain.value) &&
                   (!q || card.textContent.toLowerCase().includes(q));
        card.hidden = !ok;
        if (ok) shown++;
      });
      empty.hidden = shown !== 0;
      count.textContent = `Showing ${shown} of ${cards.length} problem statements`;
    };
    const wanted = new URLSearchParams(location.search).get('domain');
    if (wanted && [...domain.options].some(o => o.value === wanted)) domain.value = wanted;
    search.addEventListener('input', apply);
    domain.addEventListener('change', apply);
    form.addEventListener('submit', e => { e.preventDefault(); apply(); });
    form.addEventListener('reset', () => setTimeout(apply, 0));
    apply();
  }

  // Forms: no server yet, so say so instead of pretending to send
  document.querySelectorAll('[data-demo-form]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const status = form.querySelector('.form-status');
      status.textContent = 'Your details look complete, but this form is not connected to a server yet, so nothing has been sent.';
    });
  });
});
