import React from "react";

const educationData = [
  {
    degree: "Bachelor of Computer Application",
    college: "Veer Narmad South Gujarat University, Surat",
    year: "2021 – 2024",
  },
  
];

const Education = () => {
  // Pick only the first item to display
  const singleEducation = educationData[0];

  return (
    <section id="education" className="education-section">
      <div className="education-container">
        <span className="education-label">EDUCATION</span>

        <div className="education-grid">
          <div className="education-card">
            <h3>{singleEducation.degree}</h3>
            <p>{singleEducation.college}</p>
            <span className="education-year">{singleEducation.year}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
