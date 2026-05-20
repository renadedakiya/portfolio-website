import React from "react";

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "Responsive React portfolio project",
    },
    {
      title: "Weather App",
      desc: "Weather app using API",
    },
  ];

  return (
    <section className="section" id="projects">
      <h2>Projects</h2>

      <div className="project-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;