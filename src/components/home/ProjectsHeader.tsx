import {
  ArrowUpRight,
  Code2,
  Database,
  LayoutGrid,
  Bot,
  Brain,
} from "lucide-react";
import { projects } from "@/data/portfolio";

const projectIcons = [Database, Code2, LayoutGrid, Bot, Brain];

const ProjectsHeader = () => {
  return (
    <section id="projects" className="section-padding cream-section">
      <div className="content-width">
        <div className="section-heading">
          <h2 className="section-title">Featured projects</h2>
          <p>Software development, data analysis, robotics, and design.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => {
            const Icon = projectIcons[index] ?? Code2;
            return (
              <article className="project-card" key={project.title}>
                <div className="project-card-header">
                  <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                  <span>{project.category}</span>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <h4>My contribution</h4>
                  <p>{project.contribution}</p>
                  <ul className="tag-list" aria-label="Technologies">
                    {project.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                  {project.link && (
                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View repository <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsHeader;
