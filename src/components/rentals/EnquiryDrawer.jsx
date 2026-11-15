import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, Send, Calendar, MapPin, Users, Clock, AlertCircle } from 'lucide-react';

export default function EnquiryDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearEnquiry
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    eventDate: '',
    eventLocation: 'Dubai',
    estimatedGuests: '',
    eventDuration: '',
    notes: ''
  });

  const [formErrors, setFormErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = 'Please enter your name';
    if (!formData.phone.trim()) errors.phone = 'Please enter your phone number';
    if (!formData.eventDate) errors.eventDate = 'Please select a preferred event date';
    return errors;
  };

  const handleSubmitWhatsApp = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Build structured WhatsApp message
    const verifiedPhone = '971501738789'; // Verified Confetti Planner WhatsApp Business Number

    const itemListText = items
      .map((item, idx) => {
        const configText = item.configuration ? ` (${item.configuration})` : '';
        return `${idx + 1}. ${item.name}${configText} — ${item.quantity} ${item.quantity > 1 ? 'setups' : 'setup'}`;
      })
      .join('\n');

    const message = `Hello Confetti Planner,

I would like a quotation for the following event rentals and live stations:

${itemListText}

Event Date: ${formData.eventDate || 'To be confirmed'}
Event Location: ${formData.eventLocation}
Estimated Guests: ${formData.estimatedGuests || 'To be confirmed'}
Event Duration: ${formData.eventDuration || 'Standard'}

Name: ${formData.fullName}
Phone: ${formData.phone}

Additional Requirements:
${formData.notes || 'None specified'}

Please share availability and quotation details.

Thank you.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${verifiedPhone}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal-950/70 backdrop-blur-xs"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-screen max-w-lg bg-warm-white border-l border-charcoal/20 shadow-2xl flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="p-5 sm:p-6 border-b border-charcoal/10 flex items-center justify-between bg-white">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-terracotta uppercase block font-bold">
                    RENTAL QUOTATION TRAY
                  </span>
                  <h3 className="text-xl font-display font-bold text-charcoal">
                    My Rental Enquiry ({items.reduce((acc, curr) => acc + curr.quantity, 0)})
                  </h3>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 text-charcoal-500 hover:text-charcoal hover:bg-charcoal/5 transition-colors cursor-pointer"
                  aria-label="Close enquiry drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Body Scroll Area */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
                {items.length === 0 ? (
                  <div className="py-16 text-center space-y-3">
                    <span className="w-12 h-12 rounded-full bg-soft-cream flex items-center justify-center text-charcoal-400 mx-auto text-xl">
                      🛒
                    </span>
                    <h4 className="text-lg font-display font-bold text-charcoal">
                      Your enquiry list is currently empty.
                    </h4>
                    <p className="text-xs text-charcoal-500 font-mono max-w-xs mx-auto">
                      Explore our live food stations, sweet treats, and event carts to build your customized event quotation.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-4 px-6 py-2.5 bg-terracotta text-white font-mono text-xs uppercase tracking-wider font-semibold cursor-pointer"
                    >
                      Browse Catalogue
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Selected Products List */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono text-charcoal-500 pb-1 border-b border-charcoal/10">
                        <span>SELECTED EXPERIENCES</span>
                        <button
                          onClick={onClearEnquiry}
                          className="text-charcoal-400 hover:text-terracotta transition-colors text-[10px] uppercase cursor-pointer"
                        >
                          Clear All
                        </button>
                      </div>

                      <div className="divide-y divide-charcoal/10">
                        {items.map((item) => (
                          <div key={item.id} className="py-3 flex items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-14 h-12 object-cover bg-charcoal-900 border border-charcoal/10 shrink-0"
                            />
                            
                            <div className="flex-1 min-w-0">
                              <h5 className="text-sm font-display font-bold text-charcoal truncate">
                                {item.name}
                              </h5>
                              <p className="text-[10px] font-mono text-terracotta truncate">
                                {item.configuration || item.category}
                              </p>
                            </div>

                            {/* Quantity Controls */}
                            <div className="flex items-center border border-charcoal/20 bg-white">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                className="p-1.5 text-charcoal-600 hover:text-terracotta transition-colors cursor-pointer"
                                aria-label="Decrease"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-xs font-mono font-bold text-charcoal">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                className="p-1.5 text-charcoal-600 hover:text-terracotta transition-colors cursor-pointer"
                                aria-label="Increase"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              className="p-1.5 text-charcoal-400 hover:text-red-600 transition-colors cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Event Logistics Form */}
                    <form id="enquiry-form" onSubmit={handleSubmitWhatsApp} className="space-y-4 pt-4 border-t border-charcoal/10">
                      <span className="text-xs font-mono uppercase tracking-wider text-charcoal font-bold block">
                        Event Details for Quotation:
                      </span>

                      {/* Name */}
                      <div>
                        <label className="text-[11px] font-mono uppercase tracking-wider text-charcoal-600 block mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="e.g. Sarah Jenkins"
                          className={`w-full px-3 py-2 text-xs font-mono bg-white border ${
                            formErrors.fullName ? 'border-red-500' : 'border-charcoal/20'
                          } focus:border-terracotta focus:outline-none`}
                        />
                        {formErrors.fullName && (
                          <span className="text-[10px] text-red-500 font-mono mt-1 block">
                            {formErrors.fullName}
                          </span>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="text-[11px] font-mono uppercase tracking-wider text-charcoal-600 block mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+971 50 ..."
                          className={`w-full px-3 py-2 text-xs font-mono bg-white border ${
                            formErrors.phone ? 'border-red-500' : 'border-charcoal/20'
                          } focus:border-terracotta focus:outline-none`}
                        />
                        {formErrors.phone && (
                          <span className="text-[10px] text-red-500 font-mono mt-1 block">
                            {formErrors.phone}
                          </span>
                        )}
                      </div>

                      {/* Date & Location Grid */}
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-mono uppercase tracking-wider text-charcoal-600 block mb-1">
                            Event Date *
                          </label>
                          <input
                            type="date"
                            name="eventDate"
                            value={formData.eventDate}
                            onChange={handleInputChange}
                            className={`w-full px-3 py-2 text-xs font-mono bg-white border ${
                              formErrors.eventDate ? 'border-red-500' : 'border-charcoal/20'
                            } focus:border-terracotta focus:outline-none`}
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-mono uppercase tracking-wider text-charcoal-600 block mb-1">
                            Location
                          </label>
                          <select
                            name="eventLocation"
                            value={formData.eventLocation}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 text-xs font-mono bg-white border border-charcoal/20 focus:border-terracotta focus:outline-none cursor-pointer"
                          >
                            <option value="Dubai">Dubai</option>
                            <option value="Abu Dhabi">Abu Dhabi</option>
                            <option value="Sharjah">Sharjah</option>
                            <option value="Other UAE Emirate">Other UAE Emirate</option>
                            <option value="Other / To Be Confirmed">To Be Confirmed</option>
                          </select>
                        </div>
                      </div>

                      {/* Guests & Duration */}
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-mono uppercase tracking-wider text-charcoal-600 block mb-1">
                            Estimated Guests
                          </label>
                          <input
                            type="text"
                            name="estimatedGuests"
                            value={formData.estimatedGuests}
                            onChange={handleInputChange}
                            placeholder="e.g. 150 guests"
                            className="w-full px-3 py-2 text-xs font-mono bg-white border border-charcoal/20 focus:border-terracotta focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-mono uppercase tracking-wider text-charcoal-600 block mb-1">
                            Event Duration
                          </label>
                          <input
                            type="text"
                            name="eventDuration"
                            value={formData.eventDuration}
                            onChange={handleInputChange}
                            placeholder="e.g. 4 Hours / 2 Days"
                            className="w-full px-3 py-2 text-xs font-mono bg-white border border-charcoal/20 focus:border-terracotta focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Notes */}
                      <div>
                        <label className="text-[11px] font-mono uppercase tracking-wider text-charcoal-600 block mb-1">
                          Special Requirements / Theme
                        </label>
                        <textarea
                          name="notes"
                          rows="2"
                          value={formData.notes}
                          onChange={handleInputChange}
                          placeholder="Specific cart branding, outdoor power requirements, dietary guidelines..."
                          className="w-full px-3 py-2 text-xs font-mono bg-white border border-charcoal/20 focus:border-terracotta focus:outline-none resize-none"
                        />
                      </div>
                    </form>
                  </>
                )}
              </div>

              {/* Drawer Footer CTA */}
              {items.length > 0 && (
                <div className="p-5 sm:p-6 border-t border-charcoal/10 bg-white space-y-2">
                  <button
                    type="submit"
                    form="enquiry-form"
                    className="w-full py-4 px-6 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-colors shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Send Enquiry via WhatsApp →</span>
                  </button>

                  <p className="text-[10px] font-mono text-center text-charcoal-400">
                    Direct dispatch to Confetti Planner directors • No commitment required
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}

