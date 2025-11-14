import React, { forwardRef } from 'react';
import './About.css';


const About = forwardRef((props,ref) => {
    return (
        <div className='abt-container' ref={ref}>
            <div className='h4'></div>
            <div className='margin'>
                <h1>- ABOUT ME</h1>
                <p>
                I’m a Full-Stack Software Engineer with a passion for building fast, reliable, and intuitive web applications that solve real-world problems. I enjoy transforming ideas into smooth, dynamic user experiences.
                </p>
                <p>
                When I’m not coding, you’ll likely find me exploring new technologies, playing the piano, enjoying great music, or diving into a good game. Creativity and problem-solving drive me—both in tech and beyond.
                </p>

                <p>I have worked with these technologies:</p>

            </div>
            <div className="abt-body margin" >
                <div className='feat guage3 dim shadow-5'><h3>HTML</h3></div>
                <div className='feat guage3 dim shadow-5'><h3>CSS</h3></div>
                <div className='feat guage3 dim shadow-5'><h3>Javasript</h3></div>
                <div className='feat guage3 dim shadow-5'><h3>Typescript</h3></div>
                <div className='feat guage3 dim shadow-5'><h3>React</h3></div>
                <div className='feat guage2 dim shadow-5'><h3>Java</h3></div>
                <div className='feat guage2 dim shadow-5'><h3>Golang</h3></div>
                <div className='feat guage3 dim shadow-5'><h3>PostgresSQL</h3></div>
                <div className='feat guage2 dim shadow-5'><h3>MongoDB</h3></div>
                <div className='feat guage2 dim shadow-5'><h3>Express</h3></div>
                <div className='feat guage3 dim shadow-5'><h3>NodeJS</h3></div>
            </div>
        </div>
    );
})

export default About;