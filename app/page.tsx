// import { CTA } from "./comp/onents/CTA";
// import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
// import { Process } from "./components/Process";
// import { Projects } from "./components/Projects";
// import { Services } from "./components/Services";
// import { Testimonial } from "./components/Testimonial";

export default function Home() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-white font-body overflow-x-hidden">
      <Header />
      {/* <main>
        <Services />
        <Projects />
        <Process />
        <Testimonial />
        <CTA />
      </main>
      <Footer /> */}
    </div>
  );
}
