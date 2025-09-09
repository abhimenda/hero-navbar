// src/components/About.jsx
import React from 'react';
import FadeInSection from './FadeInSection';

const About = () => (
  <section id="about" className="py-20 bg-white">
    <div className="max-w-5xl mx-auto px-6 text-center">
      <FadeInSection>
        <h2 className="text-4xl font-bold mb-6">About Us</h2>
      </FadeInSection>
      <FadeInSection delay={0.2}>
        <p className="text-lg text-gray-600 mb-6">
          At Leo9 Clone Studio, we blend design thinking, behavioural science, and AI 
          to craft digital products that users love.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.4}>
        <p className="text-md text-gray-500">
          Our mission is to empower businesses by creating intuitive, scalable, and impactful digital solutions.
        </p>
      </FadeInSection>
    </div>
  </section>
);

export default About;
