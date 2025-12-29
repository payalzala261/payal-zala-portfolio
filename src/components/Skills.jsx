
const skills = [
  "React.js",
  "JavaScript",
  "HTML",
  "CSS",
  "Responsive Web Design",
  "Basic API Integration",
  "Git & GitHub",
  "Bootstrap"
];

const capabilities = [
  "Building reusable UI components",
  "Converting Figma designs to responsive UI",
  "Working with REST APIs (basic integration)",
  "Debugging and improving UI performance",
  "Collaborating with mentors and teammates"
];

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="skills-container">

        <span className="skills-label">CAPABILITIES</span>
        <h2 className="skills-title">Core Technologies & Skills</h2>

        <p className="skills-desc">
          Fresher frontend developer with strong fundamentals in web
          development, focused on building clean, responsive, and
          user-friendly interfaces while continuously learning modern
          technologies.
        </p>

        {/* Skills */}
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <span key={i} className="skill-pill">{skill}</span>
          ))}
        </div>

        {/* Capabilities */}
        <div className="capability-grid">
          {capabilities.map((cap, i) => (
            <span key={i} className="capability-pill">{cap}</span>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
