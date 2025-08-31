import FrontendLayout from '@/Layouts/FrontendLayout';
import React from 'react';

const About = () => {
  return (
    <FrontendLayout>

    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Us</h1>
          <p className="text-lg text-gray-600">Connecting Local Products to Global Markets</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 mb-4">
              Founded with a vision to bridge the gap between local producers and the market, we've been empowering small businesses and artisans since 2020. Our platform serves as a digital marketplace that brings authentic Nepali products to customers worldwide.
            </p>
            <p className="text-gray-600">
              We believe in preserving traditional craftsmanship while embracing modern technology to create sustainable business opportunities for our community.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-4">
              To empower local businesses by providing them with digital tools and market access, enabling them to grow and thrive in today's competitive marketplace.
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Supporting local artisans and producers</li>
              <li>Promoting sustainable business practices</li>
              <li>Creating economic opportunities</li>
              <li>Preserving traditional crafts</li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-8 mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Authenticity</h3>
              <p className="text-gray-600">Promoting genuine local products and traditional craftsmanship</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Community</h3>
              <p className="text-gray-600">Building strong relationships with local producers and customers</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Innovation</h3>
              <p className="text-gray-600">Embracing technology to create better opportunities</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </FrontendLayout>
  );
};

export default About;