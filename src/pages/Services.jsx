import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 1,
    title: 'Custom Furniture',
    description: 'Bespoke modern dining tables, desks, and seating blending rich woods with gold and teal accents.',
    price: 'Starting at ₹35,000',
    features: ['Premium Hardwoods', 'Custom Stain/Finish', '3D Design Preview'],
    image: '/furniture.png'
  },
  {
    id: 2,
    title: 'Architectural Woodwork',
    description: 'Interior wall paneling, modern molding, and statement wooden ceilings that redefine your space.',
    price: 'Starting at ₹95,000',
    features: ['Integrated Lighting', 'Acoustic Treatments', 'Precision Installation'],
    image: '/interior.png'
  },
  {
    id: 3,
    title: 'Modern Cabinetry',
    description: 'Sleek, minimalist kitchen and bathroom cabinets featuring seamless lines and premium hardware.',
    price: 'Starting at ₹1,50,000',
    features: ['Soft-close Hardware', 'Charcoal Counters', 'Space Optimization'],
    image: '/cabinets.png'
  }
];

export default function Services() {
  return (
    <div className="bg-cream min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-charcoal-dark mb-4">Our Services</h1>
          <p className="text-lg text-charcoal-light max-w-2xl mx-auto">
            From single bespoke pieces to full interior overhauls, discover how our modern approach to carpentry can elevate your environment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-xl shadow-lg border border-wood-100 overflow-hidden flex flex-col">
              <div className="h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold text-wood-900 mb-2">{service.title}</h3>
                <p className="text-charcoal-light mb-6 flex-grow">{service.description}</p>
                <div className="mb-6">
                  <p className="text-teal-dark font-semibold text-lg">{service.price}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-charcoal">
                      <CheckCircle2 className="h-5 w-5 text-gold mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/bookings?service=${encodeURIComponent(service.title)}`}
                  className="mt-auto block w-full text-center py-3 px-4 rounded-md shadow bg-wood-900 text-gold hover:bg-wood-700 hover:text-white transition-colors font-medium"
                >
                  Book this Service
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
