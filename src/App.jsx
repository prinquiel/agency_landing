import Nav from './components/Nav';
import Hero from './components/Hero';
import ToolsStrip from './components/ToolsStrip';
import HowItWorks from './components/HowItWorks';
import HumanInLoop from './components/HumanInLoop';
import Outcomes from './components/Outcomes';
import Process from './components/Process';
import Footer from './components/Footer';
import MagneticCursor from './components/MagneticCursor';
import { ScrollReveal } from './components/ScrollReveal';

export default function App() {
  return (
    <div className="bg-ink min-h-screen">
      <MagneticCursor />
      <Nav />
      <main>
        <Hero />
        <ScrollReveal>
          <ToolsStrip />
        </ScrollReveal>
        <ScrollReveal delay={0.05}>
          <HowItWorks />
        </ScrollReveal>
        <ScrollReveal delay={0.05}>
          <HumanInLoop />
        </ScrollReveal>
        <ScrollReveal>
          <Outcomes />
        </ScrollReveal>
        <ScrollReveal delay={0.05}>
          <Process />
        </ScrollReveal>
      </main>
      <ScrollReveal y={32}>
        <Footer />
      </ScrollReveal>
    </div>
  );
}
