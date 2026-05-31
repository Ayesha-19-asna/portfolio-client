function Skills() {
  const skills = [
    "Python",
    "Java",
    "C",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "MongoDB",
    "SQL",
  ];

  return (
    <section id="skills" className="skills">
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