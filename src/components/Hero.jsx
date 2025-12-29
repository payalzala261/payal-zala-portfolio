import "../App.css";
import heroImage from "../assets/payal.jpeg";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg"></div>

      <div className="hero-container">
        {/* Left Content */}
        <div className="hero-left">
          <span className="role-badge">FRONTEND ENGINEER</span>

          <h1 className="hero-title">Payal Zala</h1>

          <p className="hero-text">
            Crafting resilient web applications with polished user experiences
            and dependable engineering.
          </p>

          <div className="info-grid">
            <div className="info-card">
              <p>
                <span className="dot">●</span>
                I am a React.js frontend developer with 6 months of internship
                experience at Soft Solution Services Pvt. Ltd. I specialize in
                building responsive, user-friendly web applications using modern
                frontend technologies.
              </p>
            </div>

            <div className="info-card">
              <p>
                <span className="dot">●</span>
                Specialized in building performant, user-centric applications
                using HTML, CSS, JavaScript, and React.js.Front-end developer skilled in HTML, CSS, JavaScript, and React.js with a focus on responsive and user-friendly web applications.
              </p>
            </div>

            {/* NEW CARD ADDED */}
            <div className="info-card">
              <p>
                <span className="dot">●</span>
                Hands-on experience working with cross-functional teams during
                internship projects, contributing to UI development, debugging,
                and feature enhancements.
              </p>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="hero-right">
          <img src={heroImage} alt="Payal Zala" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
