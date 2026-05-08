import { Link } from 'react-router-dom';
import { Clock, MapPin, Filter, ArrowRight } from 'lucide-react';

const Safaris = () => {
  const allSafaris = [
    {
      id: 1,
      title: 'Tanzania Family Safari',
      category: 'Family',
      duration: '12 Days',
      location: 'Northern Parks',
      price: '$3,400',
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 2,
      title: 'Honeymoon Safari',
      category: 'Honeymoon',
      duration: '10 Days',
      location: 'Serengeti & Beach',
      price: '$4,200',
      image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 3,
      title: 'Classic Tanzania Safari',
      category: 'Classic',
      duration: '8 Days',
      location: 'Serengeti & Ngorongoro',
      price: '$2,450',
      image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 4,
      title: 'Short & Sweet Safari',
      category: 'Short',
      duration: '4 Days',
      location: 'Tarangire & Manyara',
      price: '$1,200',
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 5,
      title: 'Western Tanzania Safari',
      category: 'Adventure',
      duration: '9 Days',
      location: 'Mahale & Katavi',
      price: '$5,100',
      image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 6,
      title: 'Big Five Explorer',
      category: 'Classic',
      duration: '7 Days',
      location: 'Northern Circuit',
      price: '$1,980',
      image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-green-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Tanzania Safari Packages</h1>
          <p className="text-green-100 max-w-2xl mx-auto text-lg">
            Wild, fun, and designed for every curious traveller. Browse our thrilling Tanzania safari packages.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filters Placeholder */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 text-gray-600">
            <Filter size={20} />
            <span className="font-medium">Filter by category:</span>
            <div className="flex flex-wrap gap-2">
              {['All', 'Classic', 'Family', 'Honeymoon', 'Adventure'].map(cat => (
                <button key={cat} className={`px-4 py-1 rounded-full text-sm font-medium ${cat === 'All' ? 'bg-orange-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <p className="text-gray-500">{allSafaris.length} packages found</p>
        </div>

        {/* Safari Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allSafaris.map((safari) => (
            <div key={safari.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
              <div className="relative h-64">
                <img src={safari.image} alt={safari.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-orange-600 text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">
                  {safari.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{safari.title}</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-gray-500 text-sm">
                    <Clock size={16} className="mr-2 text-orange-500" />
                    <span>{safari.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <MapPin size={16} className="mr-2 text-orange-500" />
                    <span>{safari.location}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <span className="text-gray-400 text-xs block uppercase font-bold tracking-wider">Starts from</span>
                    <span className="text-xl font-bold text-gray-900">{safari.price}</span>
                  </div>
                  <Link to="/contact" className="bg-gray-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-600 transition-colors flex items-center">
                    Enquire <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Safari CTA */}
        <div className="mt-20 bg-orange-50 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between">
          <div className="mb-8 md:mb-0 md:mr-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Want a Personalized Experience?</h2>
            <p className="text-gray-600 text-lg">
              We specialize in tailor-made journeys. Let us design the perfect itinerary just for you.
            </p>
          </div>
          <Link to="/contact" className="whitespace-nowrap bg-orange-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-orange-700 transition-colors shadow-lg text-white">
            Start Planning Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Safaris;
