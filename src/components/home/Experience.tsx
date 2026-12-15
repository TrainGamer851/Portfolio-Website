import { experience } from "@/data/portfolio";

const Experience = () => (
  <section id="experience" className="section-padding cream-section">
    <div className="content-width experience-grid">
      <div>
        <h2 className="section-title">Experience</h2>
        <p className="section-description">
          Development, teaching, and hands-on learning at UC Riverside.
        </p>
      </div>
      <div className="timeline">
        {experience.map((item) => (
          <article key={item.role} className="timeline-item">
            <p className="timeline-date">{item.date}</p>
            <h3>{item.role}</h3>
            <p className="timeline-organization">{item.organization}</p>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
