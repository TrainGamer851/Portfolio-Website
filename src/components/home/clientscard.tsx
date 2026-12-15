import { Brain, Code2, Users, BookOpen } from "lucide-react";

const strengths = [
  {
    title: "Analytical thinking",
    icon: Brain,
    description:
      "Combining computer science and applied mathematics to approach complex problems.",
  },
  {
    title: "Collaborative development",
    icon: Users,
    description:
      "Working with student developers and robotics teams to build shared projects.",
  },
  {
    title: "Technical versatility",
    icon: Code2,
    description:
      "Experience across software, web development, data analysis, and robotics.",
  },
  {
    title: "Communication and mentorship",
    icon: BookOpen,
    description:
      "Supporting university students in mathematics and computer science.",
  },
];

const ClientsCard = () => (
  <section className="section-padding dark-section">
    <div className="content-width">
      <h2 className="section-title">What I bring</h2>
      <div className="strength-grid">
        {strengths.map(({ title, icon: Icon, description }) => (
          <article className="strength-card" key={title}>
            <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ClientsCard;
