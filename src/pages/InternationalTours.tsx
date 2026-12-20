import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import { motion } from 'framer-motion';
import { Search, Filter, Grid, List, X } from 'lucide-react';
import PackageCard from '../components/PackageCard';
import PackageModal from '../components/PackageModal';
import { internationalPackages, Package } from '../data/packages';

export default function InternationalTours() {
  usePageMeta(
    'International Tour Packages from Kurnool | Virat Sai Holidays',
    'International tour packages with visa assistance — Dubai, Thailand, Singapore, Bali, Maldives, Europe and more from Virat Sai Holidays, Kurnool.'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDuration, setSelectedDuration] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [searchParams] = useSearchParams();

  // Footer / shared links like /domestic?package=kerala open that package.
  useEffect(() => {
    const id = searchParams.get('package');
    if (id) {
      const pkg = internationalPackages.find((item) => item.id === id);
      if (pkg) setSelectedPackage(pkg);
    }
  }, [searchParams]);

  const durationOptions = [
    { value: 'all', label: 'All Durations' },
    { value: '3N/4D', label: '3 Nights / 4 Days' },
    { value: '4N/5D', label: '4 Nights / 5 Days' },
    { value: '5N/6D', label: '5 Nights / 6 Days' },
    { value: '6N/7D', label: '6 Nights / 7 Days' },
    { value: '11N/12D', label: '11 Nights / 12 Days' },
  ];

  const filteredPackages = useMemo(() => {
    return internationalPackages.filter(pkg => {
      const matchesSearch = pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.places.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesDuration = selectedDuration === 'all' || pkg.duration === selectedDuration;
      return matchesSearch && matchesDuration;
    });
  }, [searchQuery, selectedDuration]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-r from-primary-700 to-primary-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block px-4 py-2 bg-secondary-500 text-white rounded-full text-sm font-semibold mb-4">
              International Tours
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Discover the World
            </h1>
            <p className="text-primary-100 text-lg max-w-2xl mx-auto">
              From exotic beaches to historic cities, explore international destinations with our complete travel solutions including visa assistance
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 md:top-20 z-30 bg-white shadow-md py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 w-full md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
              {/* Filter Button (Mobile) */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden flex items-center gap-2 px-4 py-3 bg-gray-100 rounded-xl text-gray-700 font-medium"
              >
                <Filter size={18} />
                Filters
              </button>

              {/* Duration Filter (Desktop) */}
              <select
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
                className="hidden md:block px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none bg-white"
              >
                {durationOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>

              {/* View Toggle */}
              <div className="hidden md:flex items-center bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
                >
                  <Grid size={18} className={viewMode === 'grid' ? 'text-primary-600' : 'text-gray-400'} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
                >
                  <List size={18} className={viewMode === 'list' ? 'text-primary-600' : 'text-gray-400'} />
                </button>
              </div>

              {/* Results Count */}
              <span className="text-sm text-gray-500 whitespace-nowrap">
                {filteredPackages.length} packages found
              </span>
            </div>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 pt-4 border-t md:hidden"
            >
              <div className="flex flex-wrap gap-2">
                {durationOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSelectedDuration(opt.value)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                      selectedDuration === opt.value
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {filteredPackages.length > 0 ? (
            <div className={`grid gap-6 ${
              viewMode === 'grid'
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                : 'grid-cols-1 max-w-3xl mx-auto'
            }`}>
              {filteredPackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  onClick={() => setSelectedPackage(pkg)}
                />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search size={40} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No packages found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDuration('all');
                }}
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium transition-colors"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Complete International Travel Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We handle everything from visa processing to airport transfers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-2xl bg-gray-50"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Visa Assistance</h3>
              <p className="text-gray-600 text-sm">Complete visa documentation and application support</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-6 rounded-2xl bg-gray-50"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Forex Support</h3>
              <p className="text-gray-600 text-sm">Currency exchange assistance at best rates</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-6 rounded-2xl bg-gray-50"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Travel Insurance</h3>
              <p className="text-gray-600 text-sm">Comprehensive coverage for peace of mind</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="prose prose-lg max-w-3xl mx-auto text-gray-600">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">International Tour Packages from India</h2>
            <p>
              Virat Sai Holidays provides exciting international tour packages with complete travel assistance. Our packages include visa processing, flight bookings, accommodation, sightseeing, and airport transfers.
            </p>
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">Popular International Destinations</h3>
            <ul>
              <li><strong>Thailand Tours:</strong> Bangkok, Pattaya, Phuket, Chiang Mai</li>
              <li><strong>Dubai Tours:</strong> Burj Khalifa, Desert Safari, Dubai Mall</li>
              <li><strong>Singapore Tours:</strong> Sentosa, Universal Studios, Gardens by the Bay</li>
              <li><strong>Maldives Tours:</strong> Luxury resorts, water villas, snorkeling</li>
              <li><strong>Europe Tours:</strong> Paris, Switzerland, Italy, Amsterdam</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Package Modal */}
      <PackageModal pkg={selectedPackage} onClose={() => setSelectedPackage(null)} />
    </div>
  );
}
