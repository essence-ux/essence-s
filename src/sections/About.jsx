import { GraduationCap, Award, Trophy } from 'lucide-react';
import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import SurfBoard from '../components/SurfBoard.jsx';
import { about, education, certifications, achievements } from '../data/profile.js';

// Cisco's mark, from the Simple Icons set.
const CISCO = 'M16.331 18.171V17.06l-.022.01c-.25.121-.522.19-.801.203a1.186 1.186 0 01-.806-.237 1.038 1.038 0 01-.352-.498 1.21 1.21 0 01-.023-.667c.052-.225.178-.426.357-.569.16-.134.355-.218.562-.242a1.85 1.85 0 011.061.198l.024.013v-1.117l-.051-.014a2.862 2.862 0 00-1.011-.132 2.34 2.34 0 00-.903.206c-.287.132-.54.327-.739.571a2.221 2.221 0 00-.04 2.705c.295.378.709.645 1.175.756.491.12 1.006.102 1.487-.052l.082-.023M5.336 18.171V17.06l-.022.01c-.25.121-.522.19-.801.203a1.183 1.183 0 01-.806-.237 1.03 1.03 0 01-.351-.498 1.202 1.202 0 01-.024-.667c.052-.225.177-.426.357-.569.16-.134.355-.218.562-.242a1.85 1.85 0 011.061.198l.024.013v-1.117l-.051-.014a2.862 2.862 0 00-1.011-.132 2.344 2.344 0 00-.903.206 2.08 2.08 0 00-.74.571 2.224 2.224 0 00-.041 2.705 2.11 2.11 0 001.176.756c.491.12 1.005.102 1.487-.052l.083-.023M9.26 17.249l-.004.957.07.012c.22.041.441.069.664.085.195.019.391.022.587.012.187-.014.372-.049.551-.104.21-.06.405-.163.571-.305a1.16 1.16 0 00.333-.478 1.31 1.31 0 00-.007-.96 1.068 1.068 0 00-.298-.414 1.261 1.261 0 00-.438-.255l-.722-.268a.388.388 0 01-.197-.188.245.245 0 01.008-.219.382.382 0 01.154-.142.798.798 0 01.257-.074c.153-.022.308-.021.46.005.18.02.358.051.533.096l.038.008v-.883l-.069-.015a4.749 4.749 0 00-.543-.097 2.844 2.844 0 00-.714-.003c-.3.027-.585.143-.821.33-.16.126-.281.293-.351.484-.104.29-.105.608 0 .899.054.145.14.274.252.381.097.093.207.173.327.236.157.084.324.149.497.195.057.017.114.035.17.054l.085.031.024.01c.084.03.162.078.226.14.045.042.08.094.101.151a.325.325 0 01.001.161.339.339 0 01-.166.198.856.856 0 01-.275.086 2.032 2.032 0 01-.427.021 5.208 5.208 0 01-.557-.074 9.195 9.195 0 01-.287-.067l-.033-.006zm-2.475.995h1.05v-4.167h-1.05v4.167zm12.162-2.936a1.095 1.095 0 011.541.158 1.094 1.094 0 01-.157 1.541l-.017.014a1.096 1.096 0 01-1.367-1.713m-1.525.854a2.193 2.193 0 002.666 2.107 2.139 2.139 0 00.701-3.937 2.207 2.207 0 00-3.367 1.83M22.961 10.728a.52.52 0 001.039 0V9.573a.52.52 0 00-1.039 0v1.155M20.117 10.728a.522.522 0 001.041 0V8.139a.521.521 0 00-1.04 0v2.589M17.231 11.771a.521.521 0 001.039 0V6.17a.52.52 0 00-1.039 0v5.601M14.393 10.728a.521.521 0 001.04 0V8.139a.52.52 0 00-1.039 0v2.589M11.494 10.728a.522.522 0 001.039 0V9.573a.52.52 0 00-1.039 0v1.155M8.624 10.728a.52.52 0 001.039 0V8.139a.52.52 0 00-1.039 0v2.589M5.737 11.771a.52.52 0 001.039 0V6.17a.52.52 0 00-1.039 0v5.601M2.876 10.728a.522.522 0 001.04 0V8.139a.52.52 0 00-1.039 0v2.589M0 10.728a.521.521 0 001.039 0V9.573a.52.52 0 00-1.039 0v1.155';

function IssuerLogo({ issuer }) {
  if (issuer.startsWith('Cisco')) {
    return (
      <span className="issuer-logo issuer-cisco" aria-hidden="true">
        <svg viewBox="0 4.5 24 15" fill="currentColor"><path d={CISCO} /></svg>
      </span>
    );
  }
  if (issuer.startsWith('L2M')) {
    return (
      <span className="issuer-logo issuer-img" aria-hidden="true">
        <img src="/images/l2m-logo.png" alt="L2M Labs" />
      </span>
    );
  }
  if (issuer.startsWith('Qmos')) {
    return (
      <span className="issuer-logo issuer-cisco" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="11.5" cy="11.5" r="7.5" />
          <path d="M16.5 16.5L21 21" />
        </svg>
      </span>
    );
  }
  if (issuer.startsWith('NSIC')) {
    return (
      <span className="issuer-logo issuer-cisco" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <polygon points="12 3 21 19 3 19" />
          <path d="M7.5 14h9" />
        </svg>
      </span>
    );
  }
  if (issuer.startsWith('Edvlearn')) {
    return (
      <span className="issuer-logo issuer-cisco" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="4" />
          <path d="M8 12h8M8 8h5M8 16h6" />
        </svg>
      </span>
    );
  }
  return (
    <span className="issuer-logo issuer-img" aria-hidden="true">
      <img src="/images/enarxi-logo.png" alt="Enarxi Innovations" />
    </span>
  );
}

export default function About() {
  return (
    <>
      <section id="about" className="section">
        <div className="container about-grid about-top">
          <div>
            <p className="eyebrow">Profile</p>
            <h2 className="section-title">About me</h2>
            <Reveal className="about-text">{about.map((p) => <p key={p}>{p}</p>)}</Reveal>
          </div>
          <Reveal className="card pad">
            <span className="icon-box"><GraduationCap size={20} aria-hidden="true" /></span>
            <h3>{education.school}</h3>
            <p>{education.degree}</p>
            <dl className="stats">
              <div><dt>Years</dt><dd>{education.period}</dd></div>
              <div><dt>CGPA</dt><dd>{education.cgpa}</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>
      <Section id="certifications" eyebrow="Learning" title="Certifications & achievements">
        <div>
          <Reveal>
            <h3 className="list-title"><Award size={20} aria-hidden="true" />Certifications</h3>
            <ul className="tiles">
              {certifications.map((c) => (
                <li key={c.title}>
                  <IssuerLogo issuer={c.issuer} />
                  <strong>{c.title}</strong>
                  <span>{c.issuer}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <SurfBoard className="cert-board" />
            <h3 className="list-title"><Trophy size={20} aria-hidden="true" />Achievements</h3>
            <ul className="tiles">{achievements.map((a) => <li key={a.event}><strong>{a.result ? `${a.result}, ${a.event}` : a.event}</strong><span>{a.host}</span></li>)}</ul>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
