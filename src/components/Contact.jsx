import React from "react";

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <p className="contact-subtitle">GET IN TOUCH</p>
        <h2 className="contact-title">Let’s Build Something Together</h2>
        <p className="contact-text">
          I’m a passionate fresher eager to start my journey in hTML,CSS, and React.js development.
          I enjoy learning new technologies and collaborating on projects that combine creative design with
          solid engineering practices.
        </p>
        <div className="contact-buttons">
          <a href="tel:+919081219278" className="btn">Call</a>
          <a href="mailto:payalzala@261gmail.com" className="btn btn-primary">Email</a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="btn">LinkedIn</a>
        </div>
        <p className="contact-footer">
          I’m excited to contribute to projects that challenge me and help me grow as a developer.
          Feel free to reach out—I’ll respond as soon as possible.
        </p>
      </div>

      <nav className="contact-nav">
        <p className="nav-title">NAVIGATE</p>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </section>
  );
};

export default Contact;
