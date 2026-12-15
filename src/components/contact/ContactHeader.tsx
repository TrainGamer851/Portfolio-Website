import { ArrowUpRight } from "lucide-react";
import { profile, socials } from "@/data/portfolio";

const ContactHeader = () => (
  <section id="contact" className="section-padding contact-section">
    <div className="content-width contact-grid">
      <div>
        <h2 className="section-title">Let&apos;s connect.</h2>
        <p>
          I am interested in software engineering, data analytics, and
          opportunities to collaborate on meaningful technical projects.
        </p>
        <a href={`mailto:${profile.email}`} className="contact-email">
          {profile.email}
        </a>
      </div>
      <div className="contact-links">
        {socials.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target={social.name === "Email" ? undefined : "_blank"}
            rel="noreferrer"
          >
            {social.name} <ArrowUpRight size={22} />
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default ContactHeader;
