import { motion } from 'framer-motion';
import usePageMeta from '../hooks/usePageMeta';
import { Star, Quote, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { useState } from 'react';
import ReviewCard from '../components/ReviewCard';
import { reviews, stats, justDialUrl } from '../data/reviews';

export default function Reviews() {
  usePageMeta(
    'Customer Reviews | Virat Sai Holidays',
    'Rated 4.7 on JustDial with 24+ ratings. Read reviews from travelers who toured with Virat Sai Holidays, Kurnool, serving travelers since 2016.'
  );
  const [currentPage, setCurrentPage] = useState(0);
  const reviewsPerPage = 6;
  const totalPages = Math.ceil(reviews.length / reviewsPerPage);
  const paginatedReviews = reviews.slice(currentPage * reviewsPerPage, (currentPage + 1) * reviewsPerPage);

  const featuredReview = reviews[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-r from-primary-700 to-primary-900">
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block px-4 py-2 bg-white/20 text-white rounded-full text-sm font-semibold mb-4">
              Customer Reviews
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              What Our Travelers Say
            </h1>
            <p className="text-primary-100 text-lg max-w-2xl mx-auto mb-8">
              Real experiences from real travelers who explored the world with Virat Sai Holidays
            </p>

            {/* Rating Display */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={32}
                      className={`${
                        star <= 4
                          ? 'text-secondary-400 fill-secondary-400'
                          : 'text-secondary-400 fill-secondary-400/50'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-5xl font-bold text-white">{stats.rating}</span>
              </div>
              <p className="text-primary-200">Rated {stats.rating} on JustDial from {stats.reviewCount} ratings • {stats.yearsExperience} years experience since {stats.sinceYear}</p>
              <a href={justDialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-800 rounded-xl font-semibold hover:bg-primary-50 transition-colors">
                Read reviews on JustDial
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Review */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-6 md:p-10 relative overflow-hidden"
          >
            <Quote className="absolute top-6 right-6 md:top-10 md:right-10 text-white/10" size={120} />
            <div className="relative z-10">
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={20}
                    className={star <= featuredReview.rating ? 'text-secondary-400 fill-secondary-400' : 'text-secondary-400/50'}
                  />
                ))}
              </div>
              <p className="text-white text-lg md:text-2xl italic mb-6 max-w-3xl">
                "{featuredReview.comment}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {featuredReview.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-semibold">{featuredReview.name}</p>
                  <p className="text-primary-200 text-sm">{featuredReview.location} • {featuredReview.tour}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* All Reviews */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">All Reviews</h2>
            <p className="text-gray-600">A few experiences from our travelers — see all {stats.reviewCount} ratings on JustDial</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {paginatedReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
                className="p-2 rounded-lg bg-white border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                <ChevronLeft size={20} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i)}
                  className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                    currentPage === i
                      ? 'bg-primary-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                disabled={currentPage === totalPages - 1}
                className="p-2 rounded-lg bg-white border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Review Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="text-success-600" size={32} />
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.reviewCount}</p>
              <p className="text-gray-500">JustDial Ratings</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="text-secondary-600 fill-secondary-500" size={32} />
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.rating}</p>
              <p className="text-gray-500">JustDial Rating</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✈️</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.packages}</p>
              <p className="text-gray-500">Tour Packages</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏆</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.yearsExperience} Years</p>
              <p className="text-gray-500">Experience Since {stats.sinceYear}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leave Review CTA */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Traveled with Us?</h2>
            <p className="text-gray-600 mb-6 max-w-xl mx-auto">
              We'd love to hear about your experience! Share your review and help other travelers make their decision.
            </p>
            <a
              href="https://wa.me/918919032184?text=Hi, I recently traveled with Virat Sai Holidays and would like to share my feedback."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold transition-colors"
            >
              Share Your Experience
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
