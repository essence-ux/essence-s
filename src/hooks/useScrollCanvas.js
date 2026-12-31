import { useEffect } from 'react';
import { reducedMotion } from './useMotion.js';

// Page chapters in order. Anything not listed (case studies, not-found) is light.
const CHAPTERS = [
  ['.intro', '#493A63'], ['#home', '#FFFFFF'], ['#services', '#C1B6D6'], ['#projects', '#493A63'],
  ['#skills', '#BAAED1'], ['#experience', '#493A63'], ['#about', '#C1B6D6'], ['#certifications', '#C1B6D6'],
  ['.case', '#C1B6D6'], ['main > .section:not([id])', '#C1B6D6'], ['#contact', '#493A63'],
];
const RANGE = 0.72; // transition length, as a share of the viewport height
const MIDWAY = [141, 114, 190]; // muted purple, so light-to-dark never turns grey

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const luminance = (c) => c.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);

// Drives the shared background colour from the scroll position, without React re-renders.
export function useScrollCanvas(pageKey) {
  useEffect(() => {
    const root = document.documentElement;
    const meta = document.querySelector('meta[name="theme-color"]');
    const still = reducedMotion();
    let chapters = [], frame = 0, last = '';

    const paint = () => {
      frame = 0;
      if (!chapters.length) return;
      const vh = window.innerHeight;
      const range = vh * RANGE;
      let colour = chapters[0].colour;

      if (still) {
        // No blending: the navigation simply matches the section underneath it.
        const under = window.scrollY + 40;
        chapters.forEach((c) => { if (c.top <= under) colour = c.colour; });
      } else {
        const maxScroll = root.scrollHeight - vh;
        for (let i = 1; i < chapters.length; i++) {
          // Centre each change on the boundary crossing mid-screen, but always let it finish.
          const centre = Math.min(chapters[i].top - vh / 2, maxScroll - range / 2);
          const t = Math.min(1, Math.max(0, (window.scrollY - centre + range / 2) / range));
          if (t === 0) break;
          const eased = t * t * t * (t * (t * 6 - 15) + 10);
          const from = colour;
          const to = chapters[i].colour;
          colour = from.map((v, k) => v + (to[k] - v) * eased);
        }
      }

      const css = `rgb(${colour.map(Math.round).join(', ')})`;
      if (css === last) return;
      last = css;
      const light = luminance(colour);
      root.style.setProperty('--canvas', css);
      root.dataset.theme = light > 0.2 ? 'light' : 'dark';
      root.toggleAttribute('data-mid', light > 0.097 && light < 0.4);
      meta?.setAttribute('content', css);
    };

    const measure = () => {
      chapters = CHAPTERS.flatMap(([selector, hex]) => [...document.querySelectorAll(selector)].map((el) => {
        if (still) el.dataset.theme = luminance(rgb(hex)) > 0.2 ? 'light' : 'dark';
        // The hero is sticky, so it always starts the page.
        const top = el.id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY;
        return { top, colour: rgb(hex) };
      })).sort((a, b) => a.top - b.top);
      last = '';
      paint();
    };

    const onScroll = () => { frame ||= requestAnimationFrame(paint); };
    const ro = new ResizeObserver(measure); // covers resizing, images and fonts changing the page height
    ro.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    measure();
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      cancelAnimationFrame(frame);
    };
  }, [pageKey]);
}
