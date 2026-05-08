import { Map, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Destinations = () => {
  const destinations = [
    {
      name: 'Serengeti National Park',
      type: 'Wildlife Safari',
      desc: 'Home to the Great Migration and vast plains filled with predators and prey.',
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Ngorongoro Crater',
      type: 'Natural Wonder',
      desc: 'A collapsed volcano caldera that forms a unique ecosystem for the Big Five.',
      image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Tarangire National Park',
      type: 'Land of Giants',
      desc: 'Famous for its massive baobab trees and huge herds of elephants.',
      image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Zanzibar Archipelago',
      type: 'Beach Paradise',
      desc: 'Crystal clear waters and white sand beaches perfect for post-safari relaxation.',
      image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Lake Manyara',
      type: 'Birding Haven',
      desc: 'Known for its tree-climbing lions and incredible flamingos.',
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Mount Meru',
      type: 'Trekking',
      desc: 'The perfect warm-up for Kilimanjaro with stunning forest views.',
      image: 'https://images.unsplash.com/photo-1589412225863-bb2163b21932?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-green-800 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Tanzania Awaits You</h1>
          <p className="text-xl text-green-100 max-w-3xl">
            Explore our Tanzania destinations to plan journeys filled with nature, wildlife, and vibrant culture.
            From the northern circuit to the secret spots in the south.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, idx) => (
            <div key={idx} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
              <div className="relative h-72">
                <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-1 block">{dest.type}</span>
                  <h3 className="text-2xl font-bold">{dest.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-6">{dest.desc}</p>
                <Link to="/safaris" className="flex items-center text-green-800 font-bold hover:text-orange-600 transition-colors">
                  Explore Safari Packages <ArrowRight size={18} className="ml-2" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Map CTA */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 shadow-lg border border-gray-100">
          <div className="lg:w-1/2">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-6">
              <Map size={32} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Not sure where to go?</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Tanzania is vast and diverse. Our local experts can help you choose the best parks and regions based on the time of year and your personal interests.
            </p>
            <Link to="/contact" className="inline-block bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-700 transition-colors">
              Talk to an Expert
            </Link>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="aspect-video bg-gray-200 rounded-2xl overflow-hidden relative">
               <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium">
                  Interactive Map Placeholder
               </div>
               <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-50" alt="Map" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Destinations;
