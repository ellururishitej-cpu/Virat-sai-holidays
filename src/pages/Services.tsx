import { motion } from 'framer-motion';
import usePageMeta from '../hooks/usePageMeta';
import { Link } from 'react-router-dom';
import { Plane, FileText, Shield, Map, Globe, Headphones, ArrowRight, Check, type LucideIcon } from 'lucide-react';

const iconMap: { [key: string]: LucideIcon } = {
  Plane, FileText, Shield, Map, Globe
};

const services = [
  {
    id: 'flight-booking',
    title: 'Flight Ticket Booking',
    description: 'Domestic and international flight bookings at competitive prices with instant confirmation. We partner with all major airlines to get you the best deals.',
    icon: 'Plane',
    features: ['All major airlines', 'Best price guarantee', '24/7 support', 'Easy cancellation & rescheduling', 'Group booking discounts', 'Corporate travel solutions'],
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'passport',
    title: 'Passport Application Assistance',
    description: 'Complete assistance with passport application, renewal, and documentation. Our experts guide you through every step of the process.',
    icon: 'FileText',
    features: ['New passport application', 'Passport renewal', 'Tatkal service', 'Document verification', 'Appointment scheduling', 'Police verification assistance'],
    image: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'travel-insurance',
    title: 'Travel Insurance',
    description: 'Comprehensive travel insurance coverage for all your trips worldwide. Travel with peace of mind knowing you are protected.',
    icon: 'Shield',
    features: ['Trip cancellation coverage', 'Medical emergencies', 'Baggage loss/delay', '24/7 emergency assistance', 'Flight delay compensation', 'Personal liability coverage'],
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'domestic-tours',
    title: 'Domestic Tour Packages',
    description: 'Curated tour packages covering the best destinations across India. From the Himalayas to the backwaters of Kerala.',
    icon: 'Map',
    features: ['Customizable itineraries', 'Premium hotels', 'Knowledgeable local guides', 'All-inclusive packages', 'Group tours available', 'Pilgrimage tours'],
    image: 'https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'international-tours',
    title: 'International Tour Packages',
    description: 'Exciting international destinations with visa assistance and complete travel arrangements. Explore the world hassle-free.',
    icon: 'Globe',
    features: ['Visa assistance', 'Forex support', 'Travel insurance included', 'Airport transfers', 'Multi-country packages', 'Honeymoon specials'],
    image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export default function Services() {
  usePageMeta(
    'Travel Services — Flights, Passport, Insurance | Virat Sai Holidays',
    'Flight ticket booking, passport assistance, travel insurance and complete tour planning services by Virat Sai Holidays, Kurnool.'
  );
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-r from-primary-700 to-primary-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block px-4 py-2 bg-white/20 text-white rounded-full text-sm font-semibold mb-4">
              Our Services
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Complete Travel Solutions
            </h1>
            <p className="text-primary-100 text-lg max-w-2xl mx-auto">
              From flight bookings to visa assistance, we provide end-to-end travel services for all your needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid gap-8">
            {services.map((service, idx) => {
              const IconComponent = iconMap[service.icon];
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className={`grid md:grid-cols-2 ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                    {/* Image */}
                    <div className={`relative h-64 md:h-auto ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-primary-900/50 to-transparent" />
                      <div className="absolute bottom-6 left-6">
                        <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg">
                          {IconComponent && <IconComponent size={28} className="text-primary-600" />}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className={`p-6 md:p-10 flex flex-col justify-center ${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                      <p className="text-gray-600 mb-6">{service.description}</p>

                      <ul className="grid grid-cols-2 gap-3 mb-6">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                            <Check size={16} className="text-success-500 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-3">
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium transition-colors"
                        >
                          Get Quote
                          <ArrowRight size={16} />
                        </Link>
                        {service.id.includes('tour') && (
                          <Link
                            to={service.id === 'domestic-tours' ? '/domestic' : '/international'}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors"
                          >
                            View Packages
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Our Services?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We are committed to providing the best travel experience with unmatched customer support</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Headphones, title: '24/7 Support', desc: 'Round the clock assistance for all your queries' },
              { icon: Shield, title: 'Trusted Service', desc: 'Personalised service from our Kurnool & Anantapur team' },
              { icon: '💰', title: 'Best Prices', desc: 'Competitive pricing without compromising quality' },
              { icon: '🎯', title: 'Personalized', desc: 'Customized solutions for every traveler' }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center p-6 rounded-2xl bg-gray-50"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  {typeof item.icon === 'string' ? (
                    <span className="text-2xl">{item.icon}</span>
                  ) : (
                    <item.icon className="text-primary-600" size={28} />
                  )}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Need Help with Your Travel Plans?</h2>
            <p className="text-primary-100 mb-8 max-w-xl mx-auto">
              Our travel experts are ready to assist you with all your travel needs. Contact us today for personalized service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-secondary-500 hover:bg-secondary-600 text-white rounded-xl font-semibold transition-colors"
              >
                Contact Us
                <ArrowRight size={18} />
              </Link>
              <a
                href="tel:+918919032184"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold transition-colors"
              >
                Call: +91 8919032184
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
