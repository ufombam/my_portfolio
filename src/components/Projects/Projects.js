import React, { forwardRef } from 'react';
import './Projects.css';
import robo from './img/robo_app_img.png';
import smart from './img/smart_brain_img.png';
import inventory from './img/farm_inventory.png';
import fight from './img/fighting_game.png';
import election from './img/election_ui.png';
import vester from './img/vester-ai.png';
import dashboard from './img/dashboard.png';

const Projects = forwardRef((props,ref) => {
    const projects = [
        {
            id: 1,
            title: 'Modern Helthcare Dashboard ⭐⭐⭐',
            description: 'Modern Dashboard for Healthcare Patient Management System',
            tools: 'Typescript, Material UI, Node, Express, Rest API',
            github: 'https://github.com/ufombam/dashboard_simple',
            liveapp: 'https://sim-dashboard.netlify.app/',
            image: dashboard
        },
        {
            id: 2,
            title: 'Vester AI',
            description: 'Vester AI Onboarding Platform for onboarding Startups for AI assessment',
            tools: 'Typescript, HTML, CSS, Material UI',
            github: 'https://github.com/ufombam/vidare-vester-ai',
            liveapp: 'https://vester-ai.netlify.app/',
            image: vester
        },
        {
            id: 3,
            title: 'Farm Inventory ⭐⭐⭐',
            description: 'A poultry farm manager. Managing a poultry farm should be hazzle free! Track your expenditure, income, use analytical tools to know your financial stand at any time. Its easy to use',
            tools: 'React, NodeJS, Express, Knex, PostgresSQL, bootstrap',
            github: 'https://github.com/ufombam/farm_inventory_app',
            liveapp: 'https://majestic-conkies-cd1bd9.netlify.app',
            image: inventory
        },
        {
            id: 4,
            title: 'Election Monitor UI ⭐⭐',
            description: 'A Dynamic website to display news events and monitor election Process',
            tools: 'HTML, CSS, Javascript, bootstrap, several other FE libraries',
            github: 'https://github.com/ufombam/ElectionUI',
            liveapp: 'https://election-ui.netlify.app',
            image: election
        },
        {
            id: 5,
            title: 'Smart Brain',
            description: 'This App detects a face on any image link given to it. This app uses the face-detection model API to do this detection. It is very useful in security surveillance systems, KYC, clock-in apps etc.',
            tools: 'React, NodeJS, Express, Knex, Clarifiai API',
            github: 'https://github.com/ufombam/facerecognitionapp',
            liveapp: 'https://tourmaline-frangollo-155da4.netlify.app/',
            image: smart
        },
        {
            id: 6,
            title: 'Robo Friends',
            description: 'A simple React search component. #APIconsume',
            tools: 'React, NodeJS',
            github: 'https://github.com/ufombam/myrobo',
            liveapp: 'https://ufombam.github.io/myrobo/',
            image: robo
        },
        {
            id: 7,
            title: 'Fighting Game',
            description: 'Javascript fighting game',
            tools: 'Javascript, HTML, CSS, gsap',
            github: 'https://github.com/ufombam/fighting_game',
            liveapp: 'https://my-fighting-game.netlify.app/',
            image: fight
        },
    ];

    return (
        <div className="prj-container" ref={ref}>
                <div className='h4'></div>
                <div className='flex flex-center'>
                    <h1 style={{display: 'inline'}}>- My Projects</h1>
                </div>
                    {
                        projects.map((project, i) => {
                            return (
                                <div className='row' key={project.id} >
                                    <div className='tab'>
                                        <h2>{project.title}</h2>
                                        <p>{project.description}</p>
                                        <p>{`Built with: ${project.tools}`}</p>
                                    </div>
                                    <div className='tab0 hide-child' style={{
                                            backgroundImage: `url(${project.image})`
                                        }}>
                                    
                                        <div className='tab-child flex flex-column flex-wrap items-center bg-black-50 child'>
                                            <div className='ma4 prj-underline'>
                                                <svg className='ma0' stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 496 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"></path></svg>
                                                    <h2 className='child link pointer'><a href={project.github}>Github</a></h2><br></br>
                                            </div>
                                            <div className='ma5 prj-underline'>
                                                <h2 className='child link pointer'><a href={project.liveapp}>View App</a></h2>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    }
        </div>
    );
})

export default Projects;