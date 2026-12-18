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
              I am an undergraduate at the University of California, Riverside,
              pursuing degrees in Computer Science and Applied Mathematics. My
              interests include software engineering, data analytics, artificial
              intelligence, web development, and robotics.
            </p>
            <p>
              As a web developer at ACM UCR, I collaborate with fellow students
              to build responsive, interactive web applications. I also serve as
              an Undergraduate Learning Assistant and Mathematics Lab Leader,
              supporting students in programming and mathematical
              problem-solving.
            </p>
            <p>
              I enjoy developing practical technical solutions and making
              computer science and mathematics more approachable.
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
