import React, { forwardRef } from 'react';
import './About.css';


const About = forwardRef((props,ref) => {
    return (
        <div className='abt-container' ref={ref}>
            <div className='h4'></div>
            <div className='margin'>
                <h1>- ABOUT ME</h1>
                <p>I am a Full-Stack Software Engineer, a Trader and a Music lover. I am very interested in building fast, reliable, Dynamic and responsive web-Applications to meet everyday needs.</p>
                <p>In my leisure, I'd either play computer games, play the piano, listen to some good music or lookup new technologies</p>
                <p>I have worked with these technologies:</p>

            </div>
            <div className="abt-body margin" >
                <div className='feat guage3 dim shadow-5'><h3>HTML</h3></div>
                <div className='feat guage2 dim shadow-5'><h3>CSS</h3></div>
                <div className='feat guage3 dim shadow-5'><h3>Javasript</h3></div>
                <div className='feat guage3 dim shadow-5'><h3>React</h3></div>
                <div className='feat guage3 dim shadow-5'><h3>PostgresSQL</h3></div>
                <div className='feat guage2 dim shadow-5'><h3>MongoDB</h3></div>
                <div className='feat guage2 dim shadow-5'><h3>Express</h3></div>
                <div className='feat guage3 dim shadow-5'><h3>NodeJS</h3></div>
            </div>
        </div>
    );
})

export default About;