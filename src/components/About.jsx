const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">

        {/* Left Section */}
        <div className="about-left">
          <h2>About Me</h2>

          <div className="about-buttons">
            <a
              href="mailto:payalzala.dev@gmail.com"
              className="primary-btn"
            >
              Email me
            </a>

            <a
              href="https://www.linkedin.com/in/payal-zala"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn"
            >
              View LinkedIn
            </a>
          </div>
        </div>

        {/* Right Section */}
        <div className="about-right">
          <span className="label">BASED IN</span>
          <h3>Ahmedabad, Gujarat, India</h3>
          <p>
            Fresher frontend developer actively seeking an entry-level role or
            internship opportunity to apply and grow skills in real-world
            projects.
          </p>

          <div className="tag-wrapper">
            <span className="tag">Frontend development (React.js)</span>
            <span className="tag">HTML, CSS & JavaScript fundamentals</span>
            <span className="tag">Responsive UI & basic API integration</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
