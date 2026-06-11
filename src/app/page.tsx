import { TopBar } from "./v4/components/TopBar";
import { Nav } from "./v4/components/Nav";
import { Hero } from "./v4/components/Hero";
import { TrustStrip } from "./v4/components/TrustStrip";
import { Problem } from "./v4/components/Problem";
import { Comparison } from "./v4/components/Comparison";
import { RealVideos } from "./v4/components/RealVideos";
import { How } from "./v4/components/How";
import { Results } from "./v4/components/Results";
import { Curriculum } from "./v4/components/Curriculum";
import { About } from "./v4/components/About";
import { Pricing } from "./v4/components/Pricing";
import { Faq } from "./v4/components/Faq";
import { FinalCta } from "./v4/components/FinalCta";
import { Footer } from "./v4/components/Footer";
import { StickyCta } from "./v4/components/StickyCta";

export default function Home() {
  return (
    <div className="v4">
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
    </div>
  );
}
