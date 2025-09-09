import React from 'react';
import FadeInSection from './FadeInSection';

const Services = () => (
  <section id="services" className="py-20 bg-white">
    <div className="max-w-5xl mx-auto px-6">
      <FadeInSection>
        <h2 className="text-4xl font-bold mb-6">Our Services</h2>
      </FadeInSection>
      <FadeInSection delay={0.2}>
        <p className="text-lg text-gray-600 mb-4">
          We craft digital experiences using Behavioural Science, AI, and cutting-edge design.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.4}>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <li className="p-6 shadow rounded-lg bg-gray-50">UX/UI Design</li>
          <li className="p-6 shadow rounded-lg bg-gray-50">Product Strategy</li>
          <li className="p-6 shadow rounded-lg bg-gray-50">AI-Driven Innovation</li>
        </ul>
      </FadeInSection>
    </div>
  </section>
);

export default Services;
