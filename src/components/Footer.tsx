import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-gray-900 text-gray-300">
        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">VS</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Virat Sai Holidays</h3>
                  <p className="text-gray-400 text-sm">Tours & Travels</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Your trusted travel partner for domestic and international tours. We make your travel dreams come true with personalized service and expert planning.
              </p>
              {/* Real contact channels only. Add social profile links here
                  once Rishi shares the actual Facebook/Instagram/YouTube URLs. */}
              <div className="flex gap-4 pt-4">
                <a href="https://wa.me/918919032184?text=Hi, I would like to inquire about tour packages." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors">
                  <MessageCircle size={18} />
                </a>
                <a href="tel:+918919032184" aria-label="Call us" className="w-10 h-10 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                  <Phone size={18} />
                </a>
                <a href="mailto:viratsaiholidays@gmail.com" aria-label="Email us" className="w-10 h-10 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-6 text-lg">Quick Links</h4>
              <ul className="space-y-3">
                <li><Link to="/" className="hover:text-primary-400 transition-colors">Home</Link></li>
                <li><Link to="/domestic" className="hover:text-primary-400 transition-colors">Domestic Tours</Link></li>
                <li><Link to="/international" className="hover:text-primary-400 transition-colors">International Tours</Link></li>
                <li><Link to="/services" className="hover:text-primary-400 transition-colors">Our Services</Link></li>
                <li><Link to="/gallery" className="hover:text-primary-400 transition-colors">Gallery</Link></li>
                <li><Link to="/reviews" className="hover:text-primary-400 transition-colors">Reviews</Link></li>
                <li><Link to="/contact" className="hover:text-primary-400 transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            {/* Popular Packages */}
            <div>
              <h4 className="text-white font-semibold mb-6 text-lg">Popular Packages</h4>
              <ul className="space-y-3">
                <li><Link to="/domestic?package=kerala" className="hover:text-primary-400 transition-colors">Kerala Tour</Link></li>
                <li><Link to="/domestic?package=srinagar" className="hover:text-primary-400 transition-colors">Kashmir Tour</Link></li>
                <li><Link to="/international?package=dubai" className="hover:text-primary-400 transition-colors">Dubai Tour</Link></li>
                <li><Link to="/international?package=thailand" className="hover:text-primary-400 transition-colors">Thailand Tour</Link></li>
                <li><Link to="/international?package=singapore" className="hover:text-primary-400 transition-colors">Singapore Tour</Link></li>
                <li><Link to="/international?package=europe" className="hover:text-primary-400 transition-colors">Europe Tour</Link></li>
                <li><Link to="/domestic?package=andaman" className="hover:text-primary-400 transition-colors">Andaman Tour</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white font-semibold mb-6 text-lg">Contact Info</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">Address</p>
                    <p className="text-gray-400 text-sm mt-1">Sai Priyaka Comfort Inn Lodge, Vidya Nagar, Kurnool – 518001</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">Phone</p>
                    <p className="text-gray-400 text-sm mt-1">
                      <a href="tel:+918919032184" className="hover:text-primary-400">+91 8919032184</a>
                      <br />
                      <a href="tel:+919889887178" className="hover:text-primary-400">+91 9889887178</a>
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">Email</p>
                    <a href="mailto:viratsaiholidays@gmail.com" className="text-gray-400 text-sm mt-1 hover:text-primary-400">
                      viratsaiholidays@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">Working Hours</p>
                    <p className="text-gray-400 text-sm mt-1">Mon - Sat: 9:00 AM - 8:00 PM</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
              <p className="text-gray-500">
                © {new Date().getFullYear()} Virat Sai Holidays. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <span className="text-gray-500">Branches: Kurnool | Anantapur</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-20 right-4 w-11 h-11 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 z-40 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp size={20} />
      </button>
    </>
  );
}
