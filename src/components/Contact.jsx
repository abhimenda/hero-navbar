// src/components/Contact.jsx
import React from 'react';
import FadeInSection from './FadeInSection';

const Contact = () => (
  <section id="contact" className="py-20 bg-gray-100">
    <div className="max-w-4xl mx-auto px-6 text-center">
      <FadeInSection>
        <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
      </FadeInSection>

      <FadeInSection delay={0.2}>
        <p className="text-lg text-gray-600 mb-10">
          Have a project in mind? Let’s work together to create something amazing.
        </p>
      </FadeInSection>

      <FadeInSection delay={0.4}>
        <form className="grid grid-cols-1 gap-6 text-left">
          <input
            type="text"
            placeholder="Your Name"
            className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            rows="5"
            placeholder="Your Message"
            className="p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </FadeInSection>
    </div>
  </section>
);

export default Contact;
