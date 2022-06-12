import React, { useRef } from 'react';
import './App.css';
import Home from './components/Home/Home';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
//import Blog from './components/Blog/Blog';
import Contact from './components/Contact/Contact';

const App = () => {
  const refAbout = useRef();
  const toAbout = () => {
    refAbout.current.scrollIntoView({behavior: 'smooth'})
  }
  
  const refPro = useRef();
  const toProjects = () => {
    refPro.current.scrollIntoView({behavior: 'smooth'})
  }

  const refBlog = useRef();
  const toBlog = () => {
    refBlog.current.scrollIntoView({behavior: 'smooth'})
  }

  const refCont = useRef();
  const toContact = () => {
    refCont.current.scrollIntoView({behavior: 'smooth'})
  }



  return (
    <div>
      < Home  toAbout={toAbout} toProjects={toProjects} toBlog={toBlog}toContact={toContact}/>
      < About  ref={refAbout}/>
      < Projects ref={refPro}/>
      
      < Contact ref={refCont}/>
    </div>
  );
}


//< Blog ref={refBlog}/>
export default App;
