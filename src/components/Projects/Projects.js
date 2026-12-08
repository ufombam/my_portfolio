import React, { forwardRef } from 'react';
import './Projects.css';
import robo from './img/robo_app_img.png';
import smart from './img/smart_brain_img.png';
import inventory from './img/farm_inventory.png';
import fight from './img/fighting_game.png';
import election from './img/election_ui.png';
import vester from './img/vester-ai.png';
import dashboard from './img/dashboard.png';

const PROJECTS = [
  {
    id: 1,
    title: 'Healthcare Dashboard',
    description: 'Patient management system dashboard with real-time data visualisation and clean Material UI components.',
    tools: 'TypeScript · Material UI · Node.js · Express · REST API',
    github: 'https://github.com/ufombam/dashboard_simple',
    live: 'https://sim-dashboard.netlify.app/',
    image: dashboard,
  },
  {
    id: 2,
    title: 'Vester AI',
    description: 'Onboarding platform for AI-readiness assessment of startups. Clean multi-step flow with TypeScript.',
    tools: 'TypeScript · HTML · CSS · Material UI',
    github: 'https://github.com/ufombam/vidare-vester-ai',
    live: 'https://vester-ai.netlify.app/',
    image: vester,
  },
  {
    id: 3,
    title: 'Farm Inventory Manager',
    description: 'Full-stack poultry farm management app. Track income, expenditure and financial analytics in real time.',
    tools: 'React · Node.js · Express · Knex · PostgreSQL · Bootstrap',
    github: 'https://github.com/ufombam/farm_inventory_app',
    live: 'https://majestic-conkies-cd1bd9.netlify.app',
    image: inventory,
  },
  {
    id: 4,
    title: 'Election Monitor UI',
    description: 'Dynamic news and election-process monitoring site. Built to handle high traffic with real-time updates.',
    tools: 'HTML · CSS · JavaScript · Bootstrap',
    github: 'https://github.com/ufombam/ElectionUI',
    live: 'https://election-ui.netlify.app',
    image: election,
  },
  {
    id: 5,
    title: 'Smart Brain',
    description: 'Face-detection app using the Clarifai API. Useful for KYC, surveillance and clock-in systems.',
    tools: 'React · Node.js · Express · Knex · Clarifai API',
    github: 'https://github.com/ufombam/facerecognitionapp',
    live: 'https://tourmaline-frangollo-155da4.netlify.app/',
    image: smart,
  },
  {
    id: 6,
    title: 'Robo Friends',
    description: 'Searchable React component that consumes a public API to render robot character cards.',
    tools: 'React · Node.js',
    github: 'https://github.com/ufombam/myrobo',
    live: 'https://ufombam.github.io/myrobo/',
    image: robo,
  },
  {
    id: 7,
    title: 'Fighting Game',
    description: 'Browser-based fighting game with smooth GSAP animations and vanilla JavaScript game logic.',
    tools: 'JavaScript · HTML5 Canvas · CSS · GSAP',
    github: 'https://github.com/ufombam/fighting_game',
    live: 'https://my-fighting-game.netlify.app/',
    image: fight,
  },
];

const SectionPrompt = ({ cmd }) => (
  <div className="section-header pline">
    <span className="p-user">ufombam</span><span className="p-at">@</span>
    <span className="p-host">portfolio</span><span className="p-colon">:</span>
    <span className="p-path">~/projects</span><span className="p-dollar">$</span>
    <span className="p-cmd">{cmd}</span>
  </div>
);

const Projects = forwardRef((props, ref) => {
  return (
    <div className="prj-section" ref={ref}>
      <SectionPrompt cmd=" ls -la ~/projects/" />
      <div className="prj-list">
        {PROJECTS.map((p) => (
          <div className="term-win prj-card" key={p.id}>
            <div className="term-win-bar">
              <div className="term-dots">
                <span className="dot dot-r"></span>
                <span className="dot dot-y"></span>
                <span className="dot dot-g"></span>
              </div>
              <span className="term-win-title">~/projects/{p.title.toLowerCase().replace(/\s+/g, '-')}/</span>
            </div>
            <div className="prj-card-body">
              <div className="prj-info">
                <div className="cmd-line"><span>$ </span>cat README.md</div>
                <h2 className="prj-title">{p.title}</h2>
                <p className="prj-desc">{p.description}</p>
                <div className="cmd-line"><span>$ </span>cat package.json | grep tech</div>
                <div className="prj-tools">{p.tools}</div>
                <div className="prj-links">
                  <a className="prj-link" href={p.github} target="_blank" rel="noreferrer">[github]</a>
                  <a className="prj-link" href={p.live} target="_blank" rel="noreferrer">[live app]</a>
                </div>
              </div>
              <div className="prj-preview" style={{ backgroundImage: `url(${p.image})` }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default Projects;
