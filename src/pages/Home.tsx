import { useState } from 'react';
import usePageMeta from '../hooks/usePageMeta';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin, Users, Globe, Award, ArrowRight, Star, Phone,
  Plane, Shield, Headphones, ChevronRight
} from 'lucide-react';
import PackageCard from '../components/PackageCard';
import PackageModal from '../components/PackageModal';
import ReviewCard from '../components/ReviewCard';
import { allPackages, domesticPackages, internationalPackages, Package } from '../data/packages';
import { reviews, stats } from '../data/reviews';

export default function Home() {
  usePageMeta(
    'Virat Sai Holidays - Best Tours & Travels in Kurnool | Domestic & International Packages',
    'Virat Sai Holidays offers domestic and international tour packages from Kurnool & Anantapur — Kerala, Kashmir, Dubai, Thailand, Singapore and more. Call +91 8919032184.'
  );
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const featuredPackages = [
    ...domesticPackages.slice(0, 4),
    ...internationalPackages.slice(0, 4)
  ];

  // Searching looks across every package, not just the featured ones.
  const filteredPackages = (searchQuery.trim() ? allPackages : featuredPackages).filter(pkg =>
    pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pkg.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pkg.places.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const whyChooseUs = [
    {
      icon: Award,
      title: 'Best Price Guarantee',
      description: 'We offer competitive pricing without compromising on quality'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock assistance for all your travel needs'
    },
    {
      icon: Shield,
      title: 'Trusted Service',
      description: 'Personalised service from our Kurnool & Anantapur team'
    },
    {
      icon: Plane,
      title: 'Hassle-Free Travel',
      description: 'Complete travel arrangements from start to finish'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Video/Image Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/2387871/pexels-photo-2387871.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Travel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/70 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 bg-secondary-500 text-white rounded-full text-sm font-semibold mb-6">
                Your Trusted Travel Partner — Since 2016
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Explore India & The World With{' '}
                <span className="text-secondary-400">Virat Sai Holidays</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
                Discover breathtaking destinations, create unforgettable memories, and experience hassle-free travel with our expertly curated tour packages.
              </p>
            </motion.div>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-3 mb-8"
            >
              <div className="relative flex-1">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search destinations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-white/20 bg-white/10 backdrop-blur-md text-white placeholder-gray-300 focus:outline-none focus:border-secondary-400 transition-colors"
                />
              </div>
              <button
                onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-secondary-500 hover:bg-secondary-600 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
              >
                Explore Packages
                <ArrowRight size={20} />
              </button>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-8 text-white"
            >
              <div className="flex items-center gap-2">
                <Users className="text-secondary-400" size={24} />
                <div>
                  <p className="text-2xl font-bold">{stats.packages}</p>
                  <p className="text-sm text-gray-300">Tour Packages</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="text-secondary-400" size={24} />
                <div>
                  <p className="text-2xl font-bold">{stats.placesCovered}</p>
                  <p className="text-sm text-gray-300">Places Covered</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Star className="text-secondary-400" size={24} />
                <div>
                  <p className="text-2xl font-bold">{stats.rating}/5</p>
                  <p className="text-sm text-gray-300">{stats.reviewCount} JustDial Ratings</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Award className="text-secondary-400" size={24} />
                <div>
                  <p className="text-2xl font-bold">{stats.yearsExperience} Years</p>
                  <p className="text-sm text-gray-300">Experience Since {stats.sinceYear}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-3 bg-white rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Popular Packages Section */}
      <section id="packages" className="py-16 md:py-24 bg-gray-50 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Popular Destinations</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Trending Tour Packages
            </h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              Explore our most sought-after destinations curated for unforgettable experiences
            </p>
          </motion.div>

          {filteredPackages.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl font-semibold text-gray-900 mb-2">
                No packages found for “{searchQuery}”
              </p>
              <p className="text-gray-500 mb-6">
                Try another destination, or ask us — we customise tours too.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium transition-colors"
                >
                  Clear Search
                </button>
                <a
                  href={`https://wa.me/918919032184?text=${encodeURIComponent(`Hi, I'm looking for a tour to ${searchQuery}. Please share details.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium transition-colors"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPackages.slice(0, 8).map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onClick={() => setSelectedPackage(pkg)}
              />
            ))}
          </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/domestic"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold transition-colors"
            >
              View All Packages
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Your Journey, Our Priority
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                At Virat Sai Holidays, we believe every journey should be memorable. With 10+ years of experience since 2016, we provide personalized service, competitive prices, and 24/7 support to ensure your travel experience is nothing short of exceptional.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {whyChooseUs.map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="text-primary-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80"
                alt="Planning a trip with a map and camera"
                loading="lazy"
                className="rounded-2xl shadow-2xl"
              />
              {/* Stats Card */}
              <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-success-500 rounded-xl flex items-center justify-center">
                    <Star className="text-white fill-white" size={32} />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-gray-900">{stats.rating}/5</p>
                    <p className="text-gray-500">from {stats.reviewCount} JustDial ratings</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              What Our Travelers Say
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={24} className="text-secondary-400 fill-secondary-400" />
                ))}
              </div>
              <span className="text-2xl font-bold text-gray-900">{stats.rating}</span>
              <span className="text-gray-500">/5 from {stats.reviewCount} JustDial ratings</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.slice(0, 6).map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold"
            >
              View All Reviews
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
          >
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
                Contact us today for personalized travel packages at the best prices. Our team is ready to help you plan your dream vacation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+918919032184"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-secondary-500 hover:bg-secondary-600 text-white rounded-xl font-semibold transition-colors"
                >
                  <Phone size={20} />
                  Call Now: +91 8919032184
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold transition-colors"
                >
                  Send Enquiry
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Package Modal */}
      <PackageModal pkg={selectedPackage} onClose={() => setSelectedPackage(null)} />
    </div>
  );
}
