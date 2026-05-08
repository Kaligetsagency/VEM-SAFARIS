import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, MapPin, ShieldCheck, Leaf, Users } from 'lucide-react';

const Home = () => {
  const featuredSafaris = [
    {
      id: 1,
      title: 'Tanzania Classic Safari',
      duration: '8 Days',
      location: 'Serengeti & Ngorongoro',
      rating: 4.9,
      reviews: 128,
      price: 'From $2,450',
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 2,
      title: 'Big Five Explorer',
      duration: '7 Days',
      location: 'Tarangire & Manyara',
      rating: 4.8,
      reviews: 94,
      price: 'From $1,980',
      image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 3,
      title: 'Family Bush & Beach',
      duration: '12 Days',
      location: 'Safari + Zanzibar',
      rating: 5.0,
      reviews: 72,
      price: 'From $3,200',
      image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1920"
          className="absolute inset-0 w-full h-full object-cover"
          alt="Safari Hero"
        />
        <div className="relative z-20 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">Your Adventure Starts Here</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            From vast savannahs to Kilimanjaro’s summit, we help you create a Tanzania Safari that’s memorable and full of discovery.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/safaris" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center">
              Explore Safaris <ArrowRight className="ml-2" />
            </Link>
            <Link to="/kilimanjaro" className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-full font-bold text-lg transition-all">
              Climb Kilimanjaro
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Safaris */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Safari Packages</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our expert guides take you to see wildlife in their natural homes. Experience the magic of the wild at your own pace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredSafaris.map((safari) => (
              <div key={safari.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={safari.image}
                    alt={safari.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-orange-600">
                    {safari.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{safari.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center"><Clock size={16} className="mr-1" /> {safari.duration}</span>
                    <span className="flex items-center"><MapPin size={16} className="mr-1" /> {safari.location}</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center text-yellow-500">
                      <Star size={16} fill="currentColor" />
                      <span className="ml-1 font-bold text-gray-900">{safari.rating}</span>
                      <span className="ml-1 text-gray-400">({safari.reviews})</span>
                    </div>
                    <Link to="/safaris" className="text-orange-600 font-bold flex items-center hover:translate-x-1 transition-transform">
                      Details <ArrowRight size={16} className="ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/safaris" className="inline-flex items-center font-bold text-orange-600 hover:text-orange-700">
              View All Safari Packages <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Pioneering Tanzania Eco-Tours Since 2010</h2>
              <p className="text-gray-600 mb-8 text-lg">
                We design private Tanzania Tailormade Safaris and Kilimanjaro Climbs that unite luxury, sustainability, and heartfelt care.
              </p>
              <div className="space-y-6">
                {[
                  { icon: <ShieldCheck className="text-green-600" />, title: 'Safety You Can Trust', desc: 'Trained crews and well-maintained vehicles for a worry-free journey.' },
                  { icon: <Users className="text-blue-600" />, title: 'Expert Local Guides', desc: 'Locally rooted guides sharing cultural insights you won\'t find elsewhere.' },
                  { icon: <Leaf className="text-green-500" />, title: 'Sustainable Travel', desc: 'Certified efforts to support wildlife communities and meaningful tourism.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{item.title}</h4>
                      <p className="text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&q=80&w=800"
                className="rounded-3xl shadow-2xl"
                alt="Safari Guide"
              />
              <div className="absolute -bottom-8 -left-8 bg-orange-600 text-white p-8 rounded-2xl shadow-xl hidden md:block">
                <span className="text-4xl font-bold block text-white">14+</span>
                <span className="text-sm uppercase tracking-wider text-white">Years of Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Stats */}
      <section className="py-20 bg-green-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-12">Our Impact at a Glance</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <span className="text-4xl font-bold block mb-2 text-white">117</span>
              <span className="text-green-300">Tonnes of CO₂ Offset</span>
            </div>
            <div>
              <span className="text-4xl font-bold block mb-2 text-white">3000+</span>
              <span className="text-green-300">Trees Planted</span>
            </div>
            <div>
              <span className="text-4xl font-bold block mb-2 text-white">40+</span>
              <span className="text-green-300">Staff Trained</span>
            </div>
            <div>
              <span className="text-4xl font-bold block mb-2 text-white">100%</span>
              <span className="text-green-300">Local Employees</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
