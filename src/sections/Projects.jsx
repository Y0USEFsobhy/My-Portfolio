const projects = [
  {
    "title": "SproutCaree, Multi-Nursery Management SaaS",
    "description": "A role-based web app that helps nursery owners, teachers and parents manage children, classes, schedules, daily notes and announcements in one place. Built mobile-first with React, Firebase and Tailwind CSS.",
    "image": "Screenshot (11).png",
    "links": [
      "https://sproutcareebeta-git-version-2-y0usefsobhys-projects.vercel.app/",
      "https://github.com/Y0USEFsobhy/SproutCaree.Beta"
    ]
  },
  {
    "title": "Shop.co e-commerce",
    "description": "A React-based e-commerce application showcasing modern frontend development practices. Built with Vite, React Router, Redux Toolkit, Tailwind CSS, and Material UI. Implements product filtering, persistent cart state, responsive layouts, and a complete shopping experience from browsing to checkout.",
    "image": "Shop.co.png",
    "links": [
      "https://y0usefsobhy.github.io/Shop.co/#/",
      "https://github.com/Y0USEFsobhy/Shop.co"
    ]
  },
  {
    "title": "Numerical analysis",
    "description": "An interactive web application that implements essential numerical analysis methods such as root-finding, linear system solving, and interpolation. It demonstrates my ability to apply mathematical algorithms and present them through a clean, user-friendly interface.",
    "image": "Screenshot (5).png",
    "links": [
      "https://y0usefsobhy.github.io/Numerical-analysis-project/",
      "https://github.com/Y0USEFsobhy/Numerical-analysis-project"
    ]
  },
  {
    "title": "Media Team Information",
    "description": "The website presents information about a media team and their capabilities. It is divided into two main sections that show the team’s current resources and potential areas they may work on in the future. Each section contains four categories to organize the information and make it easier for visitors to explore the team’s work.",
    "image": "Screenshot (6).png",
    "links": [
      "https://y0usefsobhy.github.io/media-team/",
      "https://github.com/Y0USEFsobhy/media-team"
    ]
  },
  {
    "title": "Weather App",
    "description": "A responsive weather application built with React.js that displays real-time weather data for any city. It integrates with a weather API to show temperature, conditions, humidity, and wind speed through a clean and intuitive interface. Demonstrates API integration, state management, and dynamic UI rendering.",
    "image": "Screenshot (7).png",
    "links": [
      "https://y0usefsobhy.github.io/weather_app_react/",
      "https://github.com/Y0USEFsobhy/weather_app_react"
    ]
  },
  {
    "title": "soon..",
    "description": "Soon",
    "image": "Gemini_Generated_Image_n7obggn7obggn7ob.png",
    "links": []
  }
];

const projectTechnologies = [
  ["React", "Firebase", "Tailwind CSS"],
  ["React", "Vite", "React Router", "Redux Toolkit", "Tailwind CSS", "Material UI"],
  [],
  [],
  ["React", "Weather API"],
  []
];

function Projects() {
  return (
    <section id="projects" className="section-shell projects-section">
      <div className="section-heading">
        <div><p className="section-label">Selected work</p><h2>Projects</h2></div>
        <p>Applications built with a focus on practical, polished interfaces.</p>
      </div>
      <div className="project-list">
        {projects.map((project, index) => (
          <article className={`project-card ${index === 0 ? "featured-project" : ""}`} key={project.title}>
            <div className="project-preview"><img loading="lazy" src={`/${project.image}`} alt={`${project.title} preview`} /></div>
            <div className="project-copy">
              <span className="project-index">Project {String(index + 1).padStart(2, "0")}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {projectTechnologies[index].length > 0 && <ul className="project-tags" aria-label="Technologies">
                {projectTechnologies[index].map(tech => <li key={tech}>{tech}</li>)}
              </ul>}
              <div className="project-links">
                {project.links.map((link, i) => <a key={link} href={link} target="_blank" rel="noreferrer" className={i === 0 ? "text-link" : "secondary-link"}>{i === 0 ? "Live demo" : "Repository"} <span aria-hidden="true">↗</span></a>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Projects;
