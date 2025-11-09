import { useEffect } from 'react';

export default function useReveal(selector = '.reveal') {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(selector));
    if (!('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('revealed'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    elements.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [selector]);
}
