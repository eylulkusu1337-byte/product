import React from 'react';

const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <section className="intro mb-12">
        <h1 className="text-3xl font-semibold text-gray-800 mb-4">About Us</h1>
        <p className="text-lg text-gray-600">
          Our company is an innovative organization focused on dominating the market with modern and high-quality products. 
          Each of our products is designed to meet the needs of our customers, blending quality, functionality, and design.
        </p>
      </section>

      <section className="mission mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Mission</h2>
        <p className="text-lg text-gray-600">
          Our primary goal is to offer the best products and provide our customers with high-quality and convenient services. 
          We work diligently to earn the trust of our consumers by delivering innovative solutions that make their lives easier.
        </p>
      </section>

      <section className="products mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Products</h2>
        <ul className="list-disc pl-5 space-y-2 text-lg text-gray-600">
          <li><strong className="text-gray-800">Technological Gadgets:</strong> modern and high-tech devices.</li>
          <li><strong className="text-gray-800">Home Essentials:</strong> products to make your home more comfortable and stylish.</li>
          <li><strong className="text-gray-800">Health and Wellness:</strong> products to ensure your well-being.</li>
          <li><strong className="text-gray-800">Fashion and Accessories:</strong> trendy clothing and accessories.</li>
        </ul>
      </section>

      <section className="approach mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Approach</h2>
        <p className="text-lg text-gray-600">
          When creating every product, we pay special attention to using eco-friendly materials and advanced manufacturing technologies. 
          Our approach is focused on delivering the highest quality while minimizing environmental impact.
        </p>
      </section>

      <section className="why-choose-us mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Why Choose Us?</h2>
        <ul className="list-disc pl-5 space-y-2 text-lg text-gray-600">
          <li><strong className="text-gray-800">High Quality:</strong> Each of our products is designed to achieve excellence.</li>
          <li><strong className="text-gray-800">Innovation:</strong> We bring the latest technology and design trends to our customers.</li>
          <li><strong className="text-gray-800">Reliability:</strong> Our products are built to last and are regularly quality-checked.</li>
        </ul>
      </section>

      <section className="closing">
        <p className="text-lg text-gray-600">
          With us, you will always find products that meet your needs!
        </p>
      </section>
    </div>
  );
};

export default AboutPage;

