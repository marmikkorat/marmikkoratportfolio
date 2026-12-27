import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CareerModule from "./components/CareerModule";
import Career from "./components/Career";
import Dashboards from "./components/Dashboards";
import Credentials from "./components/Credentials";
import Contact from "./components/Contact";
import Lightbox from "./components/Lightbox";

function App() {
  // The image shown full size: { src, alt } or null.
  const [enlarged, setEnlarged] = useState(null);

  return (
    <>
      <Header />

      <main>
        <Hero />
        <CareerModule />
        <Career />
        <Dashboards onEnlarge={setEnlarged} />
        <Credentials onEnlarge={setEnlarged} />
        <Contact />
      </main>

      <Lightbox image={enlarged} onClose={() => setEnlarged(null)} />
    </>
  );
}

export default App;
