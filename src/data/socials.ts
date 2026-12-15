import { socials } from "@/data/portfolio";

export default socials.map(({ name, href }) => ({ name, link: href }));
