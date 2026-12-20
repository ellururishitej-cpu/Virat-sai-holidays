import { motion } from 'framer-motion';
import { MapPin, Clock, ArrowRight, Star } from 'lucide-react';
import { Package } from '../data/packages';

interface PackageCardProps {
  pkg: Package;
  onClick: () => void;
}

export default function PackageCard({ pkg, onClick }: PackageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer"
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative h-48 md:h-56 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Type Badge */}
        <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${
          pkg.type === 'domestic'
            ? 'bg-success-500 text-white'
            : 'bg-secondary-500 text-white'
        }`}>
          {pkg.type === 'domestic' ? ' Domestic' : 'International'}
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
          <Clock size={14} />
          <span className="text-sm font-medium">{pkg.duration}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
          {pkg.name}
        </h3>

        <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
          <MapPin size={14} />
          <span>{pkg.destination}</span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {pkg.places.slice(0, 3).map((place, idx) => (
            <span
              key={idx}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
            >
              {place}
            </span>
          ))}
          {pkg.places.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
              +{pkg.places.length - 3} more
            </span>
          )}
        </div>

        {/* Highlights */}
        {pkg.highlights && pkg.highlights.length > 0 && (
          <div className="flex items-center gap-1 text-xs text-gray-400 mb-4">
            <Star size={12} className="text-secondary-500" />
            <span>{pkg.highlights.slice(0, 2).join(' • ')}</span>
          </div>
        )}

        {/* Price / enquiry prompt */}
        <p className="mb-4 text-sm">
          {pkg.price ? (
            <>
              <span className="text-gray-500">Starting from </span>
              <span className="font-bold text-primary-700">{pkg.price}</span>
            </>
          ) : (
            <span className="font-medium text-primary-700">Call / WhatsApp for best price</span>
          )}
        </p>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="flex-1 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
          >
            View Details
            <ArrowRight size={14} />
          </button>
          <a
            href={`https://wa.me/918919032184?text=${encodeURIComponent(`Hi, I'm interested in the ${pkg.name} package (${pkg.duration}). Please share details.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="px-4 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium transition-colors"
          >
            Enquire
          </a>
        </div>
      </div>
    </motion.div>
  );
}
