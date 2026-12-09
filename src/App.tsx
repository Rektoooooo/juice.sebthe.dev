import { Nav } from "./components/Nav";
import { Closing } from "./sections/Closing";
import { Features } from "./sections/Features";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { MenuBar } from "./sections/MenuBar";
import { Privacy } from "./sections/Privacy";
import { Settings } from "./sections/Settings";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <MenuBar />
        <Settings />
        <Privacy />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
