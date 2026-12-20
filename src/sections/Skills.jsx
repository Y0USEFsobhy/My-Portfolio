const groups = [
  ["Front end", ["HTML", "CSS", "JavaScript", "React", "Vite", "Redux", "Responsive design"]],
  ["Styling", ["Native CSS", "Tailwind CSS", "Bootstrap CSS", "Styled Components"]],
  ["Languages", ["JavaScript", "C++"]],
  ["Tools", ["Git", "GitHub", "npm", "VS Code"]],
  ["Additional strengths", ["Experience working with APIs", "Basic experience in UI Design", "Quick to learn and adapt", "Efficient research & debugging with AI"]]
];
const technologies = [["React","https://react.dev"],["Next.js","https://nextjs.org"],["Tailwind CSS","https://tailwindcss.com"],["Redux","https://redux.js.org"],["Styled Components","https://styled-components.com"],["Vite","https://vitejs.dev"]];
function Skills() {
  return <section id="skills" className="section-shell skills-section">
    <div className="section-heading"><div><p className="section-label">My toolkit</p><h2>Skills</h2></div><p>Technologies and practices I use to build responsive interfaces.</p></div>
    <div className="skill-grid">{groups.map(([title, items]) => <article className="skill-group" key={title}>
      <h3>{title}</h3><ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
    </article>)}</div>
    <div className="technology-links">{technologies.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name} ↗</a>)}</div>
  </section>;
}
export default Skills;
