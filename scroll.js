'use strict';

// Scroll normally; each section plays its introduction once.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      if (!target.matches(':focus-within')) target.classList.add('scene-in');
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.09 });

  const viewport = document.documentElement.clientHeight;
  document.querySelectorAll('[data-scene]').forEach(section => {
    const box = section.getBoundingClientRect();
    if (box.top > viewport * 0.82) observer.observe(section);
  });
}
