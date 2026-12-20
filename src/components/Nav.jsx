import { useEffect, useState } from "react";

const links = [["home", "Home"], ["skills", "Skills"], ["projects", "Projects"], ["contact", "Contact"]];
function Nav() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const update = () => {
      let current = "home";
      for (const [id] of links) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 150) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <header className="site-header"><div className="nav-shell">
    <a className="wordmark" href="#home" aria-label="Yousef Sobhy home">YS<span>.</span></a>
    <nav aria-label="Main navigation">{links.map(([id, label]) =>
      <a key={id} href={`#${id}`} className={active === id ? "active" : ""} aria-current={active === id ? "location" : undefined}>{label}</a>
    )}</nav>
  </div></header>;
}
export default Nav;
