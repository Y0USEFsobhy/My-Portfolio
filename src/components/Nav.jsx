import { useEffect, useRef, useState } from "react";
import { GlassLens } from "@/components/liquid-glass/glass-lens";
import { GlassCard } from "@/components/liquid-glass/glass-card";


const links = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function Nav() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const locked = useRef(false);
  const timer = useRef();

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 70);
      if (locked.current) {
        // a click-initiated scroll is running; unlock once it settles
        clearTimeout(timer.current);
        timer.current = setTimeout(() => (locked.current = false), 150);
        return;
      }
      let current = "home";
      for (const { id } of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.body.scrollHeight - 2
      ) {
        current = links[links.length - 1].id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      clearTimeout(timer.current);
    };
  }, []);

  const handleClick = (id) => {
    setActive(id);
    locked.current = true; 
    clearTimeout(timer.current);
    timer.current = setTimeout(() => (locked.current = false), 150);
  };

  return (
    <nav
      aria-label="Main navigation"
      className={` fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-full 
        `}
    >
      <GlassCard live blur={2} tint={scrolled ? 0.5 : 0.3} className="p-2  border-0 outline-none">
        <div
          role="tablist"
          aria-label="Page sections"
          className=" relative isolate items-center flex  "
        >
          <GlassLens value={active} />
          {links.map(({ id, label }) => {
            const selected = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                role="tab"
                aria-selected={selected}
                onClick={() => handleClick(id)}
                onContextMenu={(e) => e.preventDefault()}
                className={`no-hold-btn relative  rounded-full px-4 py-2  text-sm font-medium no-underline
                ${selected ? "text-black" : "text-black"}`}
              >
                {selected && (
                  <span tinted
                  data-glass-highlight
                    className="absolute inset-0 rounded-full bg-[#404040]/60  [[data-glass-moving]_&]:opacity-0"
                    />
                  )}
                <span className={`relative  ${selected ? "" : "opacity-70"} `}>
                  {label}
                </span>
              </a>
            );
          })}
        </div>
      </GlassCard>
    </nav>
  );
}

export default Nav;
