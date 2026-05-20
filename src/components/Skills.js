import React from "react";

function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "ReactJS", "Bootstrap"];

  return (
    <section className="section" id="skills">
      <h2>Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;