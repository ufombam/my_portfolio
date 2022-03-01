import React, { forwardRef } from 'react';
import './Home.css';
import pic1 from './pic1.jpg';
import pic2 from './pic2.jpg';

const Home = forwardRef(({ toAbout, toProjects, toBlog, toContact },ref)  => {

  const changeImage = () => {
    const image = document.getElementById('myPic');
    image.src = pic1;
    setTimeout(()=>{
    image.src = pic2
    }, 3000)
  }

  return (
    <>
    <header className="z-999 fixed ph3 pv3 pv4-ns ph4-m ph5-l " style={{background: 'rgb(40, 44, 52, 0.7)'}}>
        <nav className="App btn code ttu tracked">
          <button className='pg-btn pointer dim' onClick={toAbout}><code>About me</code></button>
          <button className='pg-btn pointer dim' onClick={toProjects}><code>Projects</code></button>
          <button className='pg-btn pointer dim' onClick={toBlog}><code>Articles</code></button>
          <button className='pg-btn pointer dim' onClick={toContact}><code>Contact me</code></button>
        </nav>
    </header>
    <div ref={ref} className='App-header center'>
    <div className='h3'></div>
      <article className="card shadow-5 grow center  br3 pa3 pa4-ns mv3 ">
        <div className="tc">
          <img onMouseOver={changeImage} id='myPic' alt='my_photo' src={`${pic2}`} className="br-100 h-75 w5 dib ba b--black-05 pa2" title="Moses Ufomba"></img><br />
          <h1 className="f2 mb2">Ufomba Moses</h1><br></br>
          <h2 className="f4 fw3 white mt0">Fullstack Developer</h2>
        </div>
      </article>
        <a onClick={toContact} className="App f9 link dim br-pill ba ph3 pv2 mb2 dib white w-25 grow h2.5" href="#0">Get in touch</a>
    </div>
    </>
  );
})

export default Home;