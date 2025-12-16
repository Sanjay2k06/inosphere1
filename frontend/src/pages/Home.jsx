import React, { useState, useEffect } from 'react';
import SplashScreen from '../components/SplashScreen';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Projects from '../components/Projects';
import Stats from '../components/Stats';
import CTA from '../components/CTA';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import BlobCursor from '../components/BlobCursor';
import Navbar from '../components/Navbar';

const Home = () => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative overflow-x-hidden bg-black">
      <BlobCursor />
      {showSplash && <SplashScreen />}
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Stats />
      <CTA />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;