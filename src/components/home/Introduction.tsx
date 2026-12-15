import Image from "next/image";
import profilePhoto from "./profile.png";
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/portfolio";

const Introduction = () => {
  return (
    <section id="home" className="hero section-padding">
      <div className="content-width hero-grid">
        <figure className="hero-portrait">
          <div className="portrait-glow">
            <div className="portrait-frame">
              <Image
                src={profilePhoto}
                alt={`Portrait of ${profile.name}`}
                priority
              />
            </div>
          </div>
          <figcaption>
            <span>UC Riverside</span>
            <span>Class of 2027</span>
          </figcaption>
        </figure>
        <div className="hero-copy">
          <p className="eyebrow">&gt; Hello, I am</p>
          <h1>{profile.name}</h1>
          <p className="hero-headline">{profile.headline}</p>
          <p className="hero-description">
            I build software, explore data, and apply mathematics to solve
            problems. I am also passionate about helping students succeed in
            STEM.
          </p>
          <div className="action-row">
            <a href="#projects" className="button button-dark">
              Explore my projects <ArrowDownRight size={18} />
            </a>
            <a href="#contact" className="button button-outline">
              Contact me <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="hero-links">
            <span>
              <MapPin size={17} /> {profile.location}
            </span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={18} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={18} /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
