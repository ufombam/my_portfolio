import React, { forwardRef } from 'react';
import './About.css';

const ASCII_LOGO = `
  ███╗   ███╗ ██████╗ ███████╗███████╗███████╗
  ████╗ ████║██╔═══██╗██╔════╝██╔════╝██╔════╝
  ██╔████╔██║██║   ██║███████╗█████╗  ███████╗
  ██║╚██╔╝██║██║   ██║╚════██║██╔══╝  ╚════██║
  ██║ ╚═╝ ██║╚██████╔╝███████║███████╗███████║
  ╚═╝     ╚═╝ ╚═════╝ ╚══════╝╚══════╝╚══════╝

      ufombam :: portfolio :: v1.0.0
`;

const SWATCHES = [
  '#ff5555','#ff7b7b','#50fa7b','#39ff14',
  '#ffbd2e','#ffd700','#8be9fd','#bd93f9',
];

const EXPERIENCE = [
  {
    hash: 'a1b2c3d',
    date: 'Aug 2022 – Oct 2026',
    company: 'Ark Technologies Group · Victoria Island, Lagos',
    role: 'Software Engineer (Full Stack)',
    bullets: [
      'Built full-stack CRM (React.js + Node.js) → reduced manual ops ~85%',
      'Inventory management dashboard → 50% efficiency gain',
      'Maintained 99.9% uptime on Huawei Cloud hosting',
      'Led cross-functional tech projects & mentored junior devs',
      'Owned CI/CD pipelines and production releases',
    ],
  },
  {
    hash: 'e4f5g6h',
    date: 'Sep 2022 – Dec 2024',
    company: 'Punch Media · Magboro, Ogun',
    role: 'Frontend Developer',
    bullets: [
      'Election monitoring & real-time news website (React.js)',
      'SEO: monthly impressions 400 → 4,000; rank 30.2 → 18.8',
      'Maintained 2 production websites',
    ],
  },
  {
    hash: 'i7j8k9l',
    date: 'Mar 2022 – May 2023',
    company: 'TotalView Media · Victoria Island, Lagos',
    role: 'Frontend Developer',
    bullets: [
      'Frontend media integrations, cross-browser compatibility',
      'Agile sprints with senior devs, PMs & designers',
    ],
  },
  {
    hash: 'x9y0z1a',
    date: 'Present (Freelance)',
    company: 'Remote · Data Engineering',
    role: 'Data Engineer',
    bullets: [
      'Data pipelines in Python + SQL on Microsoft Azure',
      'Automated ingestion, cleaning & transformation workflows',
    ],
  },
];

const SKILLS = {
  'Languages': [
    ['rwxr-xr-x', 'Python'],
    ['rwxr-xr-x', 'Go (Golang)'],
    ['rwxr-xr-x', 'JavaScript (ES6+)'],
    ['rwxr-xr-x', 'TypeScript'],
    ['rwxr-xr-x', 'Bash / Shell'],
    ['rw-r--r--', 'SQL'],
    ['rw-r--r--', 'PHP'],
  ],
  'Linux & Systems': [
    ['rwxr-xr-x', 'Ubuntu Linux'],
    ['rwxr-xr-x', 'User & Group Admin'],
    ['rwxr-xr-x', 'LVM / RAID'],
    ['rwxr-xr-x', 'Docker / Podman'],
    ['rwxr-xr-x', 'Ansible'],
    ['rwxr-xr-x', 'SSH Hardening'],
    ['rwxr-xr-x', 'nginx / Apache'],
    ['rw-r--r--', 'Cockpit / systemd'],
  ],
  'Frontend': [
    ['rwxr-xr-x', 'React.js'],
    ['rwxr-xr-x', 'TypeScript'],
    ['rw-r--r--', 'HTML5 / CSS3'],
    ['rw-r--r--', 'Material UI'],
  ],
  'Backend & DB': [
    ['rwxr-xr-x', 'Node.js / Express'],
    ['rwxr-xr-x', 'REST API Design'],
    ['rw-r--r--', 'PostgreSQL'],
    ['rw-r--r--', 'MongoDB / MySQL'],
  ],
  'Cloud & Data': [
    ['rwxr-xr-x', 'Microsoft Azure'],
    ['rw-r--r--', 'Huawei Cloud'],
    ['rw-r--r--', 'Firebase'],
    ['rw-r--r--', 'Data Pipelines'],
  ],
};

const SectionPrompt = ({ cmd }) => (
  <div className="section-header pline">
    <span className="p-user">ufombam</span><span className="p-at">@</span>
    <span className="p-host">portfolio</span><span className="p-colon">:</span>
    <span className="p-path">~</span><span className="p-dollar">$</span>
    <span className="p-cmd">{cmd}</span>
  </div>
);

const About = forwardRef((props, ref) => {
  return (
    <div className="about-section" ref={ref}>
      {/* neofetch */}
      <SectionPrompt cmd=" neofetch" />
      <div className="term-win neofetch">
        <div className="term-win-bar">
          <div className="term-dots">
            <span className="dot dot-r"></span>
            <span className="dot dot-y"></span>
            <span className="dot dot-g"></span>
          </div>
          <span className="term-win-title">ufombam@portfolio — neofetch</span>
        </div>
        <div className="neofetch-body">
          <div className="neo-art">
            <pre>{ASCII_LOGO}</pre>
          </div>
          <div className="neo-info">
            {[
              ['user', 'ufombam'],
              ['name', 'Ufomba Moses'],
              ['location', 'Lagos, Nigeria'],
              ['role', 'Full-Stack Software Engineer'],
              ['uptime', '4+ years experience'],
              ['os', 'Ubuntu Linux 22.04 LTS'],
              ['shell', 'bash · zsh'],
              ['kernel', 'Linux kernel certified (Udemy)'],
            ].map(([k, v]) => (
              <div className="neo-row" key={k}>
                <span className="neo-label">{k}</span>
                <span className="neo-sep">: </span>
                <span className="neo-val">{v}</span>
              </div>
            ))}
            <div className="neo-divider">────────────────────────</div>
            {[
              ['degree', 'B.Sc. Computer Science (2:1)'],
              ['school', 'National Open University of Nigeria'],
              ['year', '2026'],
              ['rank', 'Top 7% of graduating class'],
            ].map(([k, v]) => (
              <div className="neo-row" key={k}>
                <span className="neo-label">{k}</span>
                <span className="neo-sep">: </span>
                <span className="neo-val">{v}</span>
              </div>
            ))}
            <div className="neo-colors">
              {SWATCHES.map((c) => (
                <div key={c} className="neo-swatch" style={{ background: c }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* experience */}
      <SectionPrompt cmd=" git log --experience --oneline" />
      <div className="term-win exp-section">
        <div className="term-win-bar">
          <div className="term-dots">
            <span className="dot dot-r"></span>
            <span className="dot dot-y"></span>
            <span className="dot dot-g"></span>
          </div>
          <span className="term-win-title">git log — experience</span>
        </div>
        <div className="exp-body">
          {EXPERIENCE.map((e) => (
            <div className="git-commit" key={e.hash}>
              <div className="git-hash">commit {e.hash}</div>
              <div className="git-date">Date: {e.date}</div>
              <div className="git-company">{e.company}</div>
              <div className="git-role">{e.role}</div>
              <ul className="git-bullets">
                {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* skills */}
      <SectionPrompt cmd=" ls -la /usr/lib/skills/" />
      <div className="term-win skills-section">
        <div className="term-win-bar">
          <div className="term-dots">
            <span className="dot dot-r"></span>
            <span className="dot dot-y"></span>
            <span className="dot dot-g"></span>
          </div>
          <span className="term-win-title">ls /usr/lib/skills/</span>
        </div>
        <div className="skills-body">
          <div className="skills-grid">
            {Object.entries(SKILLS).map(([cat, items]) => (
              <div className="skill-group" key={cat}>
                <div className="skill-cat">{cat}/</div>
                {items.map(([perm, name]) => (
                  <div className="skill-item" key={name}>
                    <span className="skill-perm">{perm}</span>
                    <span className="skill-name">{name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

export default About;
