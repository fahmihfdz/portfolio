import { useState } from 'react';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import SectionRail from './components/SectionRail';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import GithubActivity from './components/GithubActivity';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <div className="bg-bg text-text font-mono min-h-screen">
      <Cursor />
      <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      <SectionRail />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <GithubActivity />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
