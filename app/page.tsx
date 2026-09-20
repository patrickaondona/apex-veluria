import { Header } from "./components/Header";
import { Services } from "./components/Services";
import { Maintenance } from "./components/Maintenance";
import { Projects } from "./components/Projects";
import { Ensurance } from "./components/Ensurance";
import { About } from "./components/About";
import { Testimonial } from "./components/Testimonial";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

// import { Process } from "./components/Process";

export default function Home() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-white font-body overflow-x-hidden">
      <Header />
      <main>
        <Services />
        <Maintenance />
        <Projects />
        <Ensurance />
        <About />
        <Testimonial />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
