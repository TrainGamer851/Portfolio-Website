import { education, certifications } from "@/data/portfolio";

const AboutUs = () => {
  return (
    <section id="about" className="section-padding dark-section">
      <div className="content-width about-grid">
        <div>
          <p className="eyebrow">About me</p>
          <h2 className="section-title">Where computing meets mathematics.</h2>
          <div className="prose">
            <p>
              I am an undergraduate student at the University of California,
              Riverside, pursuing bachelor's degrees in Computer Science and
              General Applied Mathematics. My technical interests include
              software engineering, artificial intelligence, data science,
              full-stack web development, and robotics.
            </p>
            <p>
              As a Web Developer at ACM@UCR, I collaborate with student
              developers to build responsive web applications using modern
              frameworks. I also serve as an Undergraduate Learning Assistant
              and Mathematics Lab Leader, helping students strengthen their
              programming, analytical reasoning, and mathematical problem-solving
              skills.
            </p>
            <p>
              I am passionate about applying computational methods and
              mathematical principles to solve real-world problems, develop
              reliable software, and create meaningful technological solutions.
            </p>
          </div>
        </div>
        <div className="education-card">
          <p className="eyebrow">Education</p>
          <h3>University of California, Riverside</h3>
          {education.map((item) => (
            <div className="education-item" key={item.degree}>
              <h4>{item.degree}</h4>
              <p>{item.date}</p>
            </div>
          ))}
          <h4 className="cert-heading">Selected certifications</h4>
          <ul className="cert-list">
            {certifications.map((certification) => (
              <li key={certification}>{certification}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
