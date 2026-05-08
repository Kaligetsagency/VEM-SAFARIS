import { Heart, Target, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white">
      {/* Intro */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-orange-600 font-bold uppercase tracking-widest text-sm">Behind the Scenes</span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-8">Our Story: Born and Bred in Tanzania</h1>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Founded in 2010, Vem Safaris started with a simple vision: to share the raw beauty of Tanzania with the world through the eyes of those who call it home.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              What began as a small family-run outfit in Moshi has grown into a leading eco-conscious tour operator. We've spent over a decade perfecting our routes, building relationships with local communities, and ensuring that every journey we host leaves a positive footprint.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <span className="text-3xl font-bold text-green-800">14+</span>
                <p className="text-gray-500 font-medium">Years of Experience</p>
              </div>
              <div>
                <span className="text-3xl font-bold text-green-800">5000+</span>
                <p className="text-gray-500 font-medium">Happy Travelers</p>
              </div>
            </div>
          </div>
          <div className="relative">
             <img src="https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-2xl" alt="Our Story" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What We Stand For</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">Our core values guide every decision we make, from the guides we hire to the routes we choose.</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: <Heart className="text-red-500" />, title: 'Passionate Service', desc: 'We love what we do and it shows in every interaction we have with our guests.' },
            { icon: <Target className="text-blue-500" />, title: 'Local Expertise', desc: 'Our team is 100% local, offering insights that only a Tanzanian can provide.' },
            { icon: <ShieldCheck className="text-green-500" />, title: 'Ethical Tourism', desc: 'We prioritize the well-being of our staff, the environment, and the wildlife.' }
          ].map((value, idx) => (
            <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-50 rounded-2xl mb-6">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{value.title}</h3>
              <p className="text-gray-500 leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Experts</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">The people who make the magic happen. From our office staff to our field guides.</p>
         </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'David M.', role: 'Head Guide', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' },
              { name: 'Sarah J.', role: 'Safari Specialist', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400' },
              { name: 'Emanuel T.', role: 'Lead Climber', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400' },
              { name: 'Nembris K.', role: 'Travel Coordinator', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400' }
            ].map((member, idx) => (
              <div key={idx} className="group">
                <div className="relative h-80 rounded-2xl overflow-hidden mb-4">
                   <img src={member.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt={member.name} />
                </div>
                <h4 className="font-bold text-lg text-gray-900">{member.name}</h4>
                <p className="text-gray-500">{member.role}</p>
              </div>
            ))}
         </div>
      </section>
    </div>
  );
};

export default About;
