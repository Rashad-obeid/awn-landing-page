import { MotionConfig } from "motion/react";

import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Features from "./components/sections/Features";
import HowItWorks from "./components/sections/HowItWorks";
import Download from "./components/sections/Download";
import Footer from "./components/layout/Footer";
import Reveal from "./components/ui/Reveal";

function App() {
  return (
    <MotionConfig reducedMotion="user">

      <Navbar />

      <main id="home">
        <Hero />

        <Reveal>
          <Features />
        </Reveal>

        <Reveal>
          <HowItWorks />
        </Reveal>

        <Reveal>
          <Download />
        </Reveal>
      </main>

      <Footer />

    </MotionConfig>
  );
}

export default App;