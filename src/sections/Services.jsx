import { useEffect, useRef, useState } from 'react';
import { Plus, Code, PenTool, Cpu } from 'lucide-react';
import Tags from '../components/Tags.jsx';

const services = [
  { title: 'Web development', Icon: Code, text: 'Multi-page, responsive websites with interactive front-end behaviour.', tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js'] },
  { title: 'UI/UX design', Icon: PenTool, text: 'Mobile and web interfaces and navigation flows with a consistent user experience.', tags: ['Figma', 'Framer', 'Wix Studio'] },
  { title: 'Embedded systems', Icon: Cpu, text: 'Microcontroller prototypes that connect code to real appliances.', tags: ['ESP32', 'Embedded C', 'Verilog'] },
];

export default function Services() {
  const sectionRef = useRef(null);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (window.innerWidth <= 900) {
        const vh = window.innerHeight;
        const progress = Math.max(0, Math.min(1, (vh * 0.65 - rect.top) / (rect.height + vh * 0.15)));
        setOpen(Math.min(services.length - 1, Math.floor(progress * services.length)));
        return;
      }
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      setOpen(Math.min(services.length - 1, Math.round(progress * (services.length - 1))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="services" ref={sectionRef} className="section services-scroll" style={{ '--count': services.length }}>
      <div className="services-sticky">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What I do</p>
            <h2 className="section-title">Services</h2>
          </div>
          <ul className="accordion">
            {services.map(({ title, Icon, text, tags }, i) => (
              <li key={title} className={open === i ? 'is-open' : ''}>
                <h3>
                  <button type="button" aria-expanded={open === i} aria-controls={`service-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                    <small>0{i + 1}</small><span>{title}</span>
                    <span className="preview" aria-hidden="true"><Icon size={40} /></span>
                    <Plus aria-hidden="true" />
                  </button>
                </h3>
                <div className="panel" id={`service-${i}`} inert={open !== i}><div><p>{text}</p><Tags items={tags} /></div></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
