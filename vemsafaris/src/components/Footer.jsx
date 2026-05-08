import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, Share2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Company Info */}
        <div className="space-y-6">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-orange-500">Vem</span>
            <span className="text-2xl font-bold text-white">safaris</span>
          </div>
          <p className="text-gray-400">
            Locally-owned tour operator specializing in private safaris and ethical Kilimanjaro climbs since 2010.
            Meaningful travel experiences that highlight Tanzania's rich culture.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Globe size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Share2 size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold mb-6">Safari</h3>
          <ul className="space-y-4 text-gray-400">
            <li><Link to="/safaris" className="hover:text-orange-500 transition-colors">Tanzania Safari Cost</Link></li>
            <li><Link to="/safaris" className="hover:text-orange-500 transition-colors">Best Time to Visit</Link></li>
            <li><Link to="/safaris" className="hover:text-orange-500 transition-colors">Safari Packing List</Link></li>
            <li><Link to="/destinations" className="hover:text-orange-500 transition-colors">Travel in Tanzania</Link></li>
          </ul>
        </div>

        {/* Climbing */}
        <div>
          <h3 className="text-lg font-bold mb-6">Climbing</h3>
          <ul className="space-y-4 text-gray-400">
            <li><Link to="/kilimanjaro" className="hover:text-orange-500 transition-colors">Kilimanjaro Climbing Cost</Link></li>
            <li><Link to="/kilimanjaro" className="hover:text-orange-500 transition-colors">Best Time to Climb</Link></li>
            <li><Link to="/kilimanjaro" className="hover:text-orange-500 transition-colors">Packing List</Link></li>
            <li><Link to="/kilimanjaro" className="hover:text-orange-500 transition-colors">Training Tips</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-bold mb-6 text-white">Contact Us</h3>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-orange-500" />
              <span>+255 (0) 123 456 789</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-orange-500" />
              <span>info@vemsafaris.com</span>
            </li>
            <li className="flex items-center space-x-3">
              <MapPin size={18} className="text-orange-500" />
              <span>Moshi, Tanzania</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-gray-800 mt-16 pt-8 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Vem Safaris | All Rights Reserved | Privacy Policy</p>
      </div>
    </footer>
  );
};

export default Footer;
