import React from 'react';
import Hero from '../components/Hero';
import PainAgitation from '../components/PainAgitation';
import Benefits from '../components/Benefits';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import LeadMagnet from '../components/LeadMagnet';

const Home = () => {
  return (
    <main>
      <Hero />
      <PainAgitation />
      <Benefits />
      <Testimonials />
      <FAQ />
      <LeadMagnet />
    </main>
  );
};

export default Home;
