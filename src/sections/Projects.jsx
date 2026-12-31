import { useEffect, useRef, useState } from 'react';
import SplitText from '../components/SplitText.jsx';
import ProjectImage from '../components/ProjectImage.jsx';
import Tags from '../components/Tags.jsx';
import { projects } from '../data/projects.js';
import { watchHeight } from '../hooks/useMotion.js';

const otherProjects = [
  {
    title: 'Stochastic Computing Multi-Sensor Pattern Detection',
    type: 'Digital Logic · Embedded',
    summary: 'Built a multi-sensor system using stochastic bitstream processing to detect hazardous environmental patterns via digital logic.',
    tags: ['VHDL', 'Stochastic Computing', 'Digital Logic'],
  },
  {
    title: 'FPGA Hardware Neural Network Accelerator',
    type: 'RTL · Edge AI',
    summary: 'Built an RTL-based FPGA accelerator for neural network inference using parallel computation to achieve fast, deterministic execution for edge AI systems.',
    tags: ['RTL', 'FPGA', 'Verilog', 'Edge AI'],
  },
  {
    title: '30mm Gun Friction, Heat & Vibration Test Rig',
    type: 'Sangam & Ingenium 2026 · NIT Trichy',
    summary: 'Controlled pipe-based test rig using an internal rod, washer stack, and spring preload to safely replicate and monitor friction-induced heat and vibration.',
    tags: ['ESP32', 'SW-420', 'DS18B20', 'FEA / Modal Analysis'],
  },
  {
    title: 'RuralCare – Remote Health Vitals Monitoring',
    type: 'Hacksagon · Team Ol’Digoad',
    summary: 'Non-invasive vitals monitoring app using smartphone camera PPG, mic, and accelerometer with on-device signal processing and a doctor web dashboard.',
    tags: ['TensorFlow Lite', 'Google Fit API', 'Android', 'HealthTech'],
  },
  {
    title: 'IronPulse – Wearable Healthcare System',
    type: 'Central India Hackathon 3.0 · SDG 3 & 9',
    summary: 'Wearable health bracelet fusing ECG and PPG sensor data into a simple 0–100 health score (Normal / Warning / Critical) with caregiver alerts.',
    tags: ['ECG + PPG', 'BLE', 'Wearables', 'Edge AI'],
  },
  {
    title: 'SentinelEdge – Autonomous Machine Health Monitor',
    type: 'Tata Technologies InnoVent-27 · Team Ol’Digoad',
    summary: 'Closed-loop edge AI device (Sense → Decide → Act → Explain) using vibration, temperature, and current sensing with quantized TFLite Micro and FSM-bounded actuation in <100 ms.',
    tags: ['ESP32', 'TFLite Micro', 'Edge AI', 'FreeRTOS'],
  },
  {
    title: 'Self-Healing Systolic Array for Reliable Edge AI',
    type: 'VLSI Physical Design · PBL Review (6th Sem)',
    summary: '4×4 INT8 Verilog systolic array with built-in self-test, faulty MAC bypass, and Python fault-aware weight remapping preserving 91% MNIST accuracy at 4 broken MACs.',
    tags: ['Verilog', 'Python', 'INT8', 'Systolic Array'],
  },
  {
    title: 'RansomGuard – Embedded Cybersecurity System',
    type: 'Raspberry Pi 4 · PBL Review (5th Sem)',
    summary: 'Lightweight ARM ransomware protection monitoring file-system behavior with relay-based storage isolation, OLED/buzzer alerts, and secure backup (96.8% accuracy, 1.3s latency).',
    tags: ['Raspberry Pi 4', 'Python', 'Hardware Isolation', 'Security'],
  },
];

function Info({ project }) {
  return (
    <div className="showcase-info">
      <p className="eyebrow">{project.featured ? 'Featured work' : 'Selected work'}</p>
      <SplitText as="h3" text={project.title} />
      <p className="kind">{project.type}</p>
      <p className="desc">{project.summary}</p>
      <Tags items={project.tags} />
      <a className="text-link" href={`#/projects/${project.slug}`}>View case study →</a>
    </div>
  );
}

// Desktop: details stay pinned while the pictures scroll; the centred one grows.
export default function Projects() {
  const [active, setActive] = useState(0);
  const items = useRef([]);

  useEffect(() => {
    const update = () => {
      const mid = window.innerHeight / 2;
      const dist = items.current.map((el) => { const r = el.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - mid); });
      setActive(dist.indexOf(Math.min(...dist)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <section id="projects" className="section" aria-label="Selected projects">
      <div className="container">
        <SplitText text="Selected projects" />
        <div className="showcase">
          <div className="showcase-pin"><Info key={active} project={projects[active]} /></div>
          <ol className="showcase-list">
            {projects.map((p, i) => (
              <li key={p.slug} ref={(el) => { items.current[i] = el; return watchHeight(el); }} className={`${active === i ? 'is-active' : ''} ${p.featured ? 'is-featured' : ''}`}>
                <a className="showcase-shot" href={`#/projects/${p.slug}`} aria-label={`${p.title} case study`}>
                  <ProjectImage shot={{ ...p.screenshots[0], portrait: false }} project={p.title} />
                </a>
                <div className="showcase-inline"><Info project={p} /></div>
              </li>
            ))}
          </ol>
        </div>
        <div className="other-projects" aria-label="Other projects">
          <p className="eyebrow">More projects</p>
          <ul className="other-projects-list">
            {otherProjects.map((p) => (
              <li key={p.title} className="other-project-item">
                <div>
                  <h3>{p.title}</h3>
                  <p className="other-project-type">{p.type}</p>
                </div>
                <p className="other-project-summary">{p.summary}</p>
                <Tags items={p.tags} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
