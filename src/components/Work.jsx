// src/components/Work.jsx
import React from 'react';
import FadeInSection from './FadeInSection';

const Work = () => (
  <section id="work" className="py-20 bg-gray-50">
    <div className="max-w-5xl mx-auto px-6">
      <FadeInSection>
        <h2 className="text-4xl font-bold mb-6">Our Work</h2>
      </FadeInSection>
      <FadeInSection delay={0.2}>
        <p className="text-lg text-gray-600 mb-8">
          We partner with startups and enterprises to deliver user-centered digital solutions.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.4}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-white shadow rounded-lg">
            <h3 className="font-semibold text-xl mb-2">E-commerce Redesign</h3>
            <p>Boosted conversions by 35% with intuitive UI/UX design.</p>
          </div>
          <div className="p-6 bg-white shadow rounded-lg">
            <h3 className="font-semibold text-xl mb-2">AI Dashboard</h3>
            <p>Built an analytics platform powered by ML insights.</p>
          </div>
        </div>
      </FadeInSection>
    </div>
  </section>
);

export default Work;
