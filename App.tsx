import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      <Hero />
      <BentoGrid />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
