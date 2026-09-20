import Navbar from "./Navbar";
import { Hero } from "./Hero";

export function Header() {
  return (
    <header className="relative z-20 bg-background-light dark:bg-background-dark">
      <Navbar />
      <Hero />
    </header>
  );
}
