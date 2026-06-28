import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: 'Royal Teakwood Door with Traditional Carving',
    category: 'custom work',
    image: '/indian_teak_door.png',
  },
  {
    id: 2,
    title: 'Ornate Rosewood Home Mandir',
    category: 'custom work',
    image: '/indian_wooden_mandir.png',
  },
  {
    id: 3,
    title: 'Sheesham Wood Jali Partition Screen',
    category: 'interiors',
    image: '/indian_jali_partition.png',
  },
  {
    id: 4,
    title: 'Handcrafted Mahogany Wooden Swing (Jhoola)',
    category: 'furniture',
    image: '/indian_wooden_swing.png',
  },
  {
    id: 5,
    title: 'Teal Accent Wall Paneling with Gold Inlay',
    category: 'interiors',
    image: '/interior.png',
  },
  {
    id: 6,
    title: 'Minimalist Dining & Study Table',
    category: 'furniture',
    image: '/furniture.png',
  }
];

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = projects.filter(
    (project) => filter === 'all' || project.category === filter
  );

  return (
    <div className="bg-cream min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-charcoal-dark mb-4">Our Portfolio</h1>
          <p className="text-lg text-charcoal-light">
            A showcase of our finest custom woodwork and modern designs.
          </p>
        </div>

        {/* Filter */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {['all', 'furniture', 'interiors', 'custom work'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                filter === category
                  ? 'bg-wood-900 text-gold'
                  : 'bg-wood-100 text-charcoal hover:bg-wood-300'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
              <div className="aspect-w-16 aspect-h-9 w-full h-80">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-wood-900 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-teal-light font-semibold mb-1 text-sm uppercase tracking-wider">
                  {project.category}
                </p>
                <h3 className="text-2xl font-bold text-cream">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-24">
          <h2 className="text-3xl font-bold text-center text-charcoal-dark mb-12">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "The hand-carved teakwood door they designed for our entrance is a masterpiece. Every guest is mesmerized by the intricate peacock patterns. It feels like a royal welcome.",
                author: "Rajesh & Priya Sharma, Mumbai"
              },
              {
                text: "We commissioned a custom Sheesham wooden mandir for our new apartment. The precision of the carvings and the delicate brass bells integrated into the design are absolutely divine.",
                author: "Aarav Mehta, Delhi"
              },
              {
                text: "Their team crafted a gorgeous mahogany jhoola (swing) for our living room. It's the perfect blend of traditional Indian art and modern comfort. An absolute centerpiece!",
                author: "Ananya Iyer, Bangalore"
              }
            ].map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow border-t-4 border-teal-light">
                <p className="text-charcoal italic mb-4">"{t.text}"</p>
                <p className="font-semibold outline-wood-900 text-wood-700">- {t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
