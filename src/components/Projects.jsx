
const projects = [
  {
    title: "Build Your Assignment",
    desc: "Build Your Assignment is a fully responsive website created using HTML, CSS, and Bootstrap for clean structure and modern UI design.",
    tags: ["HTML", "CSS", "Bootstrap", "Responsive Design"],
    points: [
      "Created a fully responsive design to ensure accessibility on all devices.",
      "Implemented a clean and modern UI structure for intuitive navigation."
    ],
    demo: "https://assignment.digitalbizup.com/"
  },
  {
    title: "iCasper",
    desc: "The project includes multiple inner pages such as Home, Services, Accounts Section, and more, all structured with clean UI and modern styling.",
    tags: ["HTML", "CSS", "Bootstrap", "UI/UX"],
    points: [
      "Designed multiple inner pages with a consistent layout and modern styling.",
      "Enhanced user experience with intuitive navigation and clear content structure."
    ],
    demo: "https://icasper.digitalbizup.com/"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <span className="projects-label">SELECTED WORK</span>
        <h2 className="projects-title">Projects That Made An Impact</h2>
        <p className="projects-desc">
          From integrated marketplaces to specialized platforms, these projects highlight focus on performance, usability, and maintainability.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>

              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span key={i} className="project-tag">{tag}</span>
                ))}
              </div>

              <ul className="project-points">
                {project.points.map((point, i) => (
                  <li key={i}>• {point}</li>
                ))}
              </ul>

              <a href={project.demo} className="project-btn" target="_blank" rel="noopener noreferrer">
                View Live Demo
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
