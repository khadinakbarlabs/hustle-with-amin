import { TopBar } from "./components/TopBar";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { TrustStrip } from "./components/TrustStrip";
import { Problem } from "./components/Problem";
import { Comparison } from "./components/Comparison";
import { RealVideos } from "./components/RealVideos";
import { How } from "./components/How";
import { Results } from "./components/Results";
import { Curriculum } from "./components/Curriculum";
import { About } from "./components/About";
import { Pricing } from "./components/Pricing";
import { Faq } from "./components/Faq";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";
import { StickyCta } from "./components/StickyCta";

export default function V4Page() {
  return (
    <>
      <TopBar />
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <Problem />
        <Comparison />
        <RealVideos />
        <How />
        <Results />
        <Curriculum />
        <About />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
