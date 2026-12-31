import { useEffect, useRef } from 'react';
import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import { experience } from '../data/profile.js';
import { reducedMotion } from '../hooks/useMotion.js';

// Draws the timeline with the scroll position. Writes straight to the DOM, so scrolling never re-renders.
function useTimeline() {
  const wrap = useRef(null);
  useEffect(() => {
    const el = wrap.current;
    const track = el.querySelector('.timeline-track');
    const fill = el.querySelector('.timeline-fill');
    const board = el.querySelector('.timeline-board');
    const items = [...el.querySelectorAll('.timeline > li')];
    let points = [], frame = 0;

    const paint = () => {
      frame = 0;
      if (!points.length) return;
      const first = points[0];
      const span = points[points.length - 1] - first;
      // The drawing point sits 60% down the screen.
      const reach = reducedMotion() ? Infinity : window.innerHeight * 0.6 - el.getBoundingClientRect().top;
      const done = span ? Math.min(1, Math.max(0, (reach - first) / span)) : 0;
      fill.style.transform = `scaleY(${done})`;
      // The board rides the tip of the line.
      board.style.transform = `translateY(${first + done * span}px)`;
      const current = points.reduce((found, y, i) => (reach >= y ? i : found), -1);
      items.forEach((li, i) => {
        const state = i > current ? null : i === current && !reducedMotion() ? 'active' : 'done';
        if (!state) delete li.dataset.state;
        else if (li.dataset.state !== state) li.dataset.state = state;
      });
    };

    const measure = () => {
      // offsetTop ignores the reveal transform, so positions are stable mid-animation.
      points = items.map((li) => { const n = li.querySelector('.timeline-node'); return li.offsetTop + n.offsetTop + n.offsetHeight / 2; });
      for (const line of [track, fill]) {
        line.style.top = `${points[0] ?? 0}px`;
        line.style.height = `${(points[points.length - 1] ?? 0) - (points[0] ?? 0)}px`;
      }
      paint();
    };

    const onScroll = () => { frame ||= requestAnimationFrame(paint); };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    measure();
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return wrap;
}

export default function Experience() {
  const wrap = useTimeline();
  return (
    <Section id="experience" eyebrow="Career" title="Professional experience">
      <div className="timeline-wrap" ref={wrap}>
        <span className="timeline-track" aria-hidden="true" />
        <span className="timeline-fill" aria-hidden="true" />
        <span className="timeline-board" aria-hidden="true">
          <img src="/images/surfboard.webp" alt="" loading="lazy" decoding="async" draggable="false" />
        </span>
        <ol className="timeline">
          {experience.map((job) => (
            <Reveal as="li" key={job.company}>
              <span className="timeline-node" aria-hidden="true" />
              <p className="period">{job.period}</p>
              <article className="card pad">
                <h3>{job.role}</h3>
                <p className="company">{job.company}</p>
                {job.points.length > 0 && <ul className="bullets">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>}
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
