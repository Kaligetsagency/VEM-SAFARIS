import { Link } from 'react-router-dom';
import { CheckCircle, Info, Calendar, ArrowRight } from 'lucide-react';

const Kilimanjaro = () => {
  const routes = [
    {
      name: 'Lemosho Route',
      duration: '8 Days',
      difficulty: 'Moderate',
      success_rate: '95%',
      desc: 'Highly recommended for its beautiful scenery and excellent acclimatization profile.',
      image: 'https://images.unsplash.com/photo-1589412225863-bb2163b21932?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Machame Route',
      duration: '7 Days',
      difficulty: 'Challenging',
      success_rate: '85%',
      desc: 'Known as the "Whiskey" route, it offers diverse landscapes and a steeper challenge.',
      image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Northern Circuit',
      duration: '9 Days',
      difficulty: 'Moderate',
      success_rate: '98%',
      desc: 'The longest and newest route, offering nearly 360 degrees of beautiful scenery.',
      image: 'https://images.unsplash.com/photo-1589412227329-586b241319d1?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="relative h-[60vh] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img src="https://images.unsplash.com/photo-1589412225863-bb2163b21932?auto=format&fit=crop&q=80&w=1920" className="absolute inset-0 w-full h-full object-cover" alt="Kilimanjaro" />
        <div className="relative z-20 text-center px-4">
          <h1 className="text-5xl font-bold mb-4 text-white">Conquer Africa's Highest Peak</h1>
          <p className="text-xl max-w-2xl mx-auto">Rise and climb. Kilimanjaro packages designed to challenge your spirit and reward you with epic views.</p>
        </div>
      </div>

      {/* Routes Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Route</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Climb at your own pace and experience Kilimanjaro in a way that feels honestly like never before.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {routes.map((route, idx) => (
            <div key={idx} className="flex flex-col h-full bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow">
              <img src={route.image} alt={route.name} className="h-64 w-full object-cover" />
              <div className="p-8 flex-grow">
                <h3 className="text-2xl font-bold mb-4">{route.name}</h3>
                <p className="text-gray-600 mb-6">{route.desc}</p>
                <div className="space-y-3 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Duration:</span>
                    <span className="font-bold">{route.duration}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Difficulty:</span>
                    <span className="font-bold">{route.difficulty}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Success Rate:</span>
                    <span className="font-bold text-green-600">{route.success_rate}</span>
                  </div>
                </div>
                <Link to="/contact" className="block text-center bg-green-800 text-white py-3 rounded-xl font-bold hover:bg-green-900 transition-colors">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Climb With Us */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8 text-white">Why Climb With Vem Safaris?</h2>
              <div className="space-y-6">
                {[
                  { icon: <CheckCircle className="text-orange-500" />, title: 'High Success Rates', desc: 'Our routes and pacing are designed for optimal acclimatization.' },
                  { icon: <CheckCircle className="text-orange-500" />, title: 'Ethical Treatment', desc: 'KPAP registered. We take care of our porters and crew.' },
                  { icon: <CheckCircle className="text-orange-500" />, title: 'Expert Mountain Guides', desc: 'WFR certified guides with over 10 years of experience.' },
                  { icon: <CheckCircle className="text-orange-500" />, title: 'Quality Equipment', desc: 'Top-tier mountain hardware and nutritious meals provided.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex space-x-4">
                    <div className="mt-1">{item.icon}</div>
                    <div>
                      <h4 className="font-bold text-xl text-white">{item.title}</h4>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 p-12 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-bold mb-6 text-white">Kilimanjaro Facts</h3>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3 text-gray-300">
                  <Info size={18} className="text-orange-500" />
                  <span>Height: 5,895m (19,341ft)</span>
                </li>
                <li className="flex items-center space-x-3 text-gray-300">
                  <Info size={18} className="text-orange-500" />
                  <span>Type: Dormant Stratovolcano</span>
                </li>
                <li className="flex items-center space-x-3 text-gray-300">
                  <Calendar size={18} className="text-orange-500" />
                  <span>Best Time: Jan-Mar & Jun-Oct</span>
                </li>
              </ul>
              <div className="mt-10 p-6 bg-orange-600 rounded-2xl text-center text-white">
                <p className="font-bold text-lg mb-2">Ready to start?</p>
                <Link to="/contact" className="inline-flex items-center text-white font-bold underline">
                  Request a climbing quote <ArrowRight size={18} className="ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Kilimanjaro;
