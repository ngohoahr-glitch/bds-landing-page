
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Curriculum from './components/Curriculum';
import Instructors from './components/Instructors';
import Testimonials from './components/Testimonials';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#fffdf5]">
      <Header scrolled={scrolled} />
      <main className="flex-grow">
        <section id="hero">
          <Hero />
        </section>
        
        <section id="benefits" className="py-24 bg-white relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
          <Benefits />
        </section>

        <section id="curriculum" className="py-24 bg-gold-soft">
          <Curriculum />
        </section>

        <section id="instructors" className="py-24 bg-white">
          <Instructors />
        </section>

        <section id="testimonials" className="py-24 bg-gold-soft">
          <Testimonials />
        </section>

        <section id="register" className="py-24 bg-gold-royal relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/brushed-alum.png')]"></div>
          <RegistrationForm />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
