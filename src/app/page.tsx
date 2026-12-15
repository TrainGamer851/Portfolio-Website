import Introduction from "@/components/home/Introduction";
import AboutUs from "@/components/about/AboutUs";
import ProjectsHeader from "@/components/home/ProjectsHeader";
import ServicesAndSkills from "@/components/home/servicesandskills";
import Experience from "@/components/home/Experience";
import ClientsCard from "@/components/home/clientscard";
import ContactHeader from "@/components/contact/ContactHeader";

const Home = () => (
  <main id="main-content">
    <Introduction />
    <AboutUs />
    <ProjectsHeader />
    <ServicesAndSkills />
    <Experience />
    <ClientsCard />
    <ContactHeader />
  </main>
);

export default Home;
