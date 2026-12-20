function ArrowIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>;
}
function DownloadIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4" /></svg>;
}

function Landing() {
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-copy">
        <p className="hero-intro"><span className="status-dot" /> I’m Yousef Sobhy</p>
        <h1>Front-End Developer<span className="hero-period">.</span><br /><span className="hero-subtitle">Building for the web.</span></h1>
        <p className="hero-description">I’m a Computer Science graduate focused on React and modern web development. Over the past three years, I’ve been building my front-end skills and exploring how to grow into a full-stack developer.</p>
        <div className="hero-actions">
          <a className="primary-button" href="#projects">Explore projects <ArrowIcon /></a>
          <a className="outline-button" href="/Yousef Sobhy CV.pdf" download>Download CV <DownloadIcon /></a>
        </div>
      </div>
      <div className="portrait-frame">
        <div className="portrait-inner"><img src="/IMG_20241027_113425_779_2.jpg" alt="Yousef Sobhy" /></div>
        <div className="portrait-caption"><span>Yousef Sobhy</span><span>Front-End Developer</span></div>
      </div>
    </section>
  );
}
export default Landing;
