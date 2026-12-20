import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Clock, Check, XCircle, MessageCircle, Phone, CalendarDays, BedDouble } from 'lucide-react';
import { Package } from '../data/packages';

interface PackageModalProps {
  pkg: Package | null;
  onClose: () => void;
}

export default function PackageModal({ pkg, onClose }: PackageModalProps) {
  if (!pkg) return null;

  const handleEnquiry = () => {
    const phone = '918919032184';
    const message = `Hi, I'm interested in the ${pkg.name} package (${pkg.duration}).\n\nDestinations: ${pkg.places.join(', ')}\n\nPlease share the itinerary and pricing details.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-colors"
          >
            <X size={20} />
          </button>

          {/* Image */}
          <div className="relative h-64 md:h-72">
            <img
              src={pkg.image}
              alt={pkg.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 ${
                pkg.type === 'domestic' ? 'bg-success-500' : 'bg-secondary-500'
              } text-white`}>
                {pkg.type === 'domestic' ? 'Domestic' : 'International'}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{pkg.name}</h2>
              <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm">
                <span className="flex items-center gap-1.5">
                  <Clock size={16} />
                  {pkg.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={16} />
                  {pkg.destination}
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            {/* Places */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Places Covered</h3>
              <div className="flex flex-wrap gap-2">
                {pkg.places.map((place, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 bg-primary-50 text-primary-700 rounded-lg text-sm font-medium"
                  >
                    {place}
                  </span>
                ))}
              </div>
            </div>

            {/* Highlights */}
            {pkg.highlights && pkg.highlights.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Package Highlights</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {pkg.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-600">
                      <Check size={16} className="text-success-500 flex-shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Price / booking prompt */}
            <div className="mb-6 p-4 bg-secondary-50 border border-secondary-100 rounded-xl flex flex-wrap items-center justify-between gap-3">
              {pkg.price ? (
                <p className="text-gray-700">
                  Starting from{' '}
                  <span className="text-xl font-bold text-primary-700">{pkg.price}</span>
                </p>
              ) : (
                <p className="font-medium text-gray-700">
                  Best price on call / WhatsApp — fares change with dates &amp; group size.
                </p>
              )}
              {(pkg.hotelCategory || (pkg.departureDates && pkg.departureDates.length > 0)) && (
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  {pkg.hotelCategory && (
                    <span className="flex items-center gap-1.5">
                      <BedDouble size={16} className="text-primary-600" />
                      {pkg.hotelCategory}
                    </span>
                  )}
                  {pkg.departureDates && pkg.departureDates.length > 0 && (
                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={16} className="text-primary-600" />
                      {pkg.departureDates.join(', ')}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Itinerary (shown once Rishi adds the day-by-day plan) */}
            {pkg.itinerary && pkg.itinerary.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Day-by-Day Itinerary</h3>
                <ol className="space-y-2">
                  {pkg.itinerary.map((day, idx) => (
                    <li key={idx} className="flex gap-3 text-gray-600">
                      <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary-100 text-primary-700 text-xs font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="pt-1">{day}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Inclusions */}
            <div className="mb-6 p-4 bg-gray-50 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {pkg.inclusions ? 'Package Inclusions' : 'Typical Inclusions'}
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                {(pkg.inclusions ?? [
                  'Accommodation',
                  'Transportation',
                  'Sightseeing',
                  'Meals (as per itinerary)',
                  'Tour Guide',
                  '24/7 Support',
                ]).map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <Check size={14} className="text-success-500 flex-shrink-0" /> {item}
                  </li>
                ))}
              </ul>
              {!pkg.inclusions && (
                <p className="text-xs text-gray-400 mt-3">
                  Exact inclusions for this package are confirmed on enquiry.
                </p>
              )}
            </div>

            {/* Exclusions */}
            {pkg.exclusions && pkg.exclusions.length > 0 && (
              <div className="mb-6 p-4 bg-gray-50 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Not Included</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                  {pkg.exclusions.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <XCircle size={14} className="text-red-400 flex-shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleEnquiry}
                className="flex-1 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} />
                WhatsApp Enquiry
              </button>
              <a
                href="tel:+918919032184"
                className="flex-1 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Phone size={18} />
                Call Now
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
