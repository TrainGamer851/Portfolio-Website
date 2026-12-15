import { profile } from "@/data/portfolio";

const Footer = () => (
  <footer className="site-footer">
    <div className="content-width footer-row">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <a href="#home">Back to top ↑</a>
    </div>
  </footer>
);

export default Footer;
