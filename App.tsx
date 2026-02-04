import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Connect } from './components/sections/Connect';
import { Events } from './components/sections/Events';
import { Story } from './components/sections/Story';
import { Grow } from './components/sections/Grow';
import { GlobalPresence } from './components/sections/GlobalPresence';
import { Support } from './components/sections/Support';
import { Safety } from './components/sections/Safety';
import { FAQ } from './components/sections/FAQ';
import { Footer } from './components/layout/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-50 text-stone-900 font-sans selection:bg-brand-200">
      <Navbar />
      <main>
        <Hero />
        <Connect />
        <Events />
        <Story />
        <Grow />
        <GlobalPresence />
        <Support />
        <Safety />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;