"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { skills } from "@/data/portfolio";

const ServicesAndSkills = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="skills" className="section-padding skills-section">
      <div className="content-width skills-grid">
        <div>
          <h2 className="section-title">Services and skills</h2>
          <p className="skills-intro">
            Combining technical development, analytical thinking, and STEM
            education.
          </p>
        </div>
        <div className="accordion">
          {skills.map((skill, index) => (
            <div className="accordion-item" key={skill.title}>
              <h3>
                <button
                  type="button"
                  className="accordion-button"
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  aria-expanded={openIndex === index}
                  aria-controls={`skill-panel-${index}`}
                >
                  <span>{skill.title}</span>
                  {openIndex === index ? (
                    <Minus aria-hidden="true" size={22} />
                  ) : (
                    <Plus aria-hidden="true" size={22} />
                  )}
                </button>
              </h3>
              <div
                className="accordion-panel"
                id={`skill-panel-${index}`}
                hidden={openIndex !== index}
              >
                <p>{skill.description}</p>
                <ul className="tag-list" aria-label="Skills">
                  {skill.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesAndSkills;
