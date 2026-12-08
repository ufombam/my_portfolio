import React, { useState, useEffect, forwardRef } from 'react';
import './Home.css';

const TITLE = 'Full-Stack Engineer · Linux Systems · Data Engineer';

const Home = forwardRef(({ toAbout, toProjects, toBlog, toContact }, ref) => {
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(TITLE.slice(0, i));
      if (i >= TITLE.length) { clearInterval(id); setDone(true); }
    }, 42);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <header className="term-nav">
        <div className="nav-prompt pline">
          <span className="p-user">ufombam</span>
          <span className="p-at">@</span>
          <span className="p-host">portfolio</span>
          <span className="p-colon">:</span>
          <span className="p-path">~</span>
          <span className="p-dollar">$</span>
        </div>
        <nav className="nav-links">
          <button className="nav-btn" onClick={toAbout}>cd about/</button>
          <button className="nav-btn" onClick={toProjects}>cd projects/</button>
          <button className="nav-btn" onClick={toBlog}>cd articles/</button>
          <button className="nav-btn" onClick={toContact}>./contact.sh</button>
        </nav>
      </header>

      <section className="hero-section" ref={ref}>
        <div className="term-win hero-window">
          <div className="term-win-bar">
            <div className="term-dots">
              <span className="dot dot-r"></span>
              <span className="dot dot-y"></span>
              <span className="dot dot-g"></span>
            </div>
            <span className="term-win-title">ufombam@portfolio: ~</span>
          </div>
          <div className="hero-body">
            <div className="pline">
              <span className="p-user">ufombam</span><span className="p-at">@</span>
              <span className="p-host">portfolio</span><span className="p-colon">:</span>
              <span className="p-path">~</span><span className="p-dollar">$</span>
              <span className="p-cmd"> whoami</span>
            </div>
            <div className="term-out">
              <div className="hero-name">Ufomba Moses</div>
            </div>

            <div className="pline">
              <span className="p-user">ufombam</span><span className="p-at">@</span>
              <span className="p-host">portfolio</span><span className="p-colon">:</span>
              <span className="p-path">~</span><span className="p-dollar">$</span>
              <span className="p-cmd"> cat title.txt</span>
            </div>
            <div className="term-out hero-typewriter">
              {typed}{!done && <span className="cursor"></span>}
            </div>

            <div className="pline">
              <span className="p-user">ufombam</span><span className="p-at">@</span>
              <span className="p-host">portfolio</span><span className="p-colon">:</span>
              <span className="p-path">~</span><span className="p-dollar">$</span>
              <span className="p-cmd"> ls -1 ./</span>
            </div>
            <div className="term-out">
              <div className="hero-ls">
                <button className="ls-dir" onClick={toAbout}>about/</button>
                <button className="ls-dir" onClick={toProjects}>projects/</button>
                <button className="ls-dir" onClick={toBlog}>articles/</button>
                <button className="ls-dir" onClick={toContact}>contact/</button>
              </div>
            </div>

            <div className="pline">
              <span className="p-user">ufombam</span><span className="p-at">@</span>
              <span className="p-host">portfolio</span><span className="p-colon">:</span>
              <span className="p-path">~</span><span className="p-dollar">$</span>
              <span className="cursor"></span>
            </div>
          </div>
        </div>
        <button className="cta-btn" onClick={toContact}>$ ./contact.sh</button>
      </section>
    </>
  );
});

export default Home;
