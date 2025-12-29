const Nvbar = () => {
  return (
    <>
      <nav className="navbar">
        <div className="logo">P Z</div>

        <ul className="menu">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="#contact" className="btn">Let's collaborate</a>
      </nav>
    </>
  );
};

export default Nvbar;
