
import React from 'react';
import { Shield, Award, Clock, Package } from 'lucide-react';

const benefits = [
  {
    icon: <Shield className="h-10 w-10 text-aqua-600" />,
    title: "Superior Filtration",
    description: "Remove contaminants and improve water taste."
  },
  {
    icon: <Award className="h-10 w-10 text-aqua-600" />,
    title: "Satisfaction Guaranteed",
    description: "Risk-free purchase with our return policy."
  },
  {
    icon: <Clock className="h-10 w-10 text-aqua-600" />,
    title: "Expert Advice",
    description: "Our team can help you choose the right filter."
  },
  {
    icon: <Package className="h-10 w-10 text-aqua-600" />,
    title: "Fast & Reliable Shipping",
    description: "Get your filter delivered quickly."
  }
];

const BenefitsSection = () => {
  return (
    <section className="py-16 bg-softGreen/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose AquaPure for Your Water Filter Needs?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're committed to providing you with the best water filtration solutions for your home.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white rounded-lg p-6 text-center shadow-soft hover:shadow-medium transition-shadow duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-aqua-100 mb-4">
                {benefit.icon}
              </div>
              <h3 className="font-bold text-xl mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
