import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MapPin, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function EventModal({ isOpen, onClose, initialService = '' }) {
  const [formData, setFormData] = useState({
    eventType: initialService || 'Exhibition Stands',
    city: 'Dubai',
    guestCount: '250 - 500',
    date: '',
    budget: 'AED 150k - 350k',
    name: '',
    email: '',
    phone: '',
    company: '',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const eventTypes = [
    'Exhibition Stands',
    'Corporate Galas',
    'Product Launches',
    'Corporate Conferences',
    'Brand Activations'
  ];

  const cities = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Other Emirates'];
  const guestRanges = ['< 100 VIPs', '100 - 300', '300 - 800', '1,000+ Delegates'];
  const budgets = ['AED 75k - 150k', 'AED 150k - 350k', 'AED 350k - 750k', 'AED 1M+'];

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      // Trigger refined confetti celebration with brand terracotta & gold
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#B77458', '#444646', '#D9BA8F', '#EEE8DF'],
        shapes: ['triangle', 'square'],
        disableForReducedMotion: true
      });
    }, 600);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-charcoal-900/80 backdrop-blur-sm"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl bg-warm-white border border-charcoal/10 shadow-2xl rounded-none z-10 overflow-hidden my-8"
        >
          {/* Header Accent Bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-terracotta via-terracotta-400 to-champagne" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-charcoal-400 hover:text-charcoal transition-colors rounded-none hover:bg-charcoal/5"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-6 sm:p-10">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="text-[11px] uppercase tracking-ultra-wide font-medium text-terracotta block mb-1">
                    START AN EXPERIENTIAL INQUIRY
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-charcoal">
                    Plan Your Next Corporate Experience
                  </h3>
                  <p className="text-sm text-charcoal-400 mt-1">
                    Tell us about your event vision in the UAE. Our production studio will contact you within 24 hours.
                  </p>
                </div>

                {/* Event Type selector */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">
                    Primary Service Required
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {eventTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({ ...formData, eventType: type })}
                        className={`px-3 py-2 text-xs font-medium border text-left transition-all ${
                          formData.eventType === type
                            ? 'bg-charcoal text-warm-white border-charcoal shadow-sm'
                            : 'bg-white/70 text-charcoal-600 border-charcoal/15 hover:border-terracotta'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* City & Guests */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-terracotta" /> Location / Emirate
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-white border border-charcoal/15 px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-terracotta"
                    >
                      {cities.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-terracotta" /> Expected Attendance
                    </label>
                    <select
                      value={formData.guestCount}
                      onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                      className="w-full bg-white border border-charcoal/15 px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-terracotta"
                    >
                      {guestRanges.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Timeline & Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-terracotta" /> Target Event Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-white border border-charcoal/15 px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-terracotta"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" /> Estimated Budget Scope
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-white border border-charcoal/15 px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-terracotta"
                    >
                      {budgets.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Contact info */}
                <div className="border-t border-charcoal/10 pt-4 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Your Full Name *"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-charcoal/15 px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-terracotta"
                    />
                    <input
                      type="text"
                      placeholder="Company / Organization *"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-white border border-charcoal/15 px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-terracotta"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      placeholder="Corporate Email *"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-charcoal/15 px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-terracotta"
                    />
                    <input
                      type="tel"
                      placeholder="Phone / WhatsApp (+971 ...)"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-charcoal/15 px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-terracotta"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Brief description of event goals, venue ideas, or design requirements..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-white border border-charcoal/15 px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-terracotta resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2 flex items-center justify-between">
                  <p className="text-[11px] text-charcoal-400">
                    Confetti Planner respects corporate confidentiality (NDA available).
                  </p>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-600 text-white px-6 py-3 font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50"
                  >
                    {loading ? 'Submitting...' : 'Send Inquiry'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-12 text-center space-y-5">
                <div className="w-16 h-16 bg-terracotta/10 text-terracotta mx-auto flex items-center justify-center rounded-full">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-charcoal">
                    Inquiry Received with Distinction
                  </h3>
                  <p className="text-sm text-charcoal-500 mt-2 max-w-md mx-auto">
                    Thank you, <span className="font-semibold text-charcoal">{formData.name}</span>. Our lead creative producer will review your brief for <span className="font-semibold text-terracotta">{formData.eventType}</span> in {formData.city} and connect with you shortly.
                  </p>
                </div>
                <div className="pt-4">
                  <button
                    onClick={handleReset}
                    className="bg-charcoal text-warm-white px-6 py-2.5 text-xs uppercase tracking-wider font-semibold hover:bg-charcoal-800 transition-colors"
                  >
                    Return to Homepage
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
