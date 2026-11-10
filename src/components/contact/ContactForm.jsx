import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, Mail } from 'lucide-react';
import ServiceEnquiryHint from './ServiceEnquiryHint';
import { submitEventEnquiry, generateMailtoUrl } from '../../services/enquiryService';

const SERVICES = [
  'Exhibition Stands',
  'Corporate Galas',
  'Product Launches',
  'Corporate Conferences',
  'Brand Activations',
  'Multiple Services',
  'Other / Not Sure Yet',
];

const LOCATIONS = [
  'Dubai',
  'Abu Dhabi',
  'Sharjah',
  'Other UAE Emirate',
  'GCC / International',
  'Not Decided',
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    service: '',
    location: '',
    eventDate: '',
    attendees: '',
    projectDetails: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionState, setSubmissionState] = useState(null); // 'success' | 'unconfigured' | 'error'
  const [submissionError, setSubmissionError] = useState('');

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide a valid business email.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g. name@company.com).';
    }

    // Accepts international formats, optional plus, digits, spaces, hyphens (min 7 digits)
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide a phone or mobile number.';
    } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      newErrors.phone = 'Please enter a valid phone number with country code.';
    }

    if (!formData.service) {
      newErrors.service = 'Please select a service discipline.';
    }

    if (!formData.location) {
      newErrors.location = 'Please select an event location.';
    }

    if (!formData.projectDetails.trim() || formData.projectDetails.trim().length < 10) {
      newErrors.projectDetails = 'Please share a few details about your project (min. 10 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!validate()) {
      // Focus first error field for accessibility
      const firstError = Object.keys(errors)[0];
      const element = document.getElementById(firstError);
      if (element) element.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmissionError('');

    try {
      const result = await submitEventEnquiry(formData);

      if (result.success) {
        setSubmissionState('success');
      } else if (result.isUnconfigured) {
        setSubmissionState('unconfigured');
      } else {
        setSubmissionState('error');
        setSubmissionError(result.error || 'Submission failed. Please try again.');
      }
    } catch (err) {
      setSubmissionState('error');
      setSubmissionError('An unexpected error occurred. Please contact us via email.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      service: '',
      location: '',
      eventDate: '',
      attendees: '',
      projectDetails: '',
    });
    setErrors({});
    setSubmissionState(null);
  };

  return (
    <div id="enquiry-form" className="bg-white border border-charcoal/10 p-6 sm:p-10 lg:p-12 shadow-sm">
      
      {/* Header */}
      <div className="mb-8">
        <span className="text-[11px] font-mono tracking-ultra-wide uppercase text-terracotta font-bold block mb-2">
          START A CONVERSATION
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-charcoal tracking-tight">
          Tell us what you're planning.
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-charcoal-600 leading-relaxed font-normal">
          Every project begins with a conversation. Share a few details and our team can better understand your requirements.
        </p>
      </div>

      {/* Confirmed Real Success State */}
      {submissionState === 'success' && (
        <div className="p-8 bg-soft-cream/50 border border-terracotta/30 text-charcoal space-y-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-terracotta" />
            <h3 className="text-xl font-display font-bold text-charcoal">
              Enquiry Received
            </h3>
          </div>
          <p className="text-sm text-charcoal-600 leading-relaxed">
            Thank you, <span className="font-semibold text-charcoal">{formData.fullName}</span>. Your enquiry for <span className="font-semibold text-terracotta">{formData.service}</span> has been received. Our senior production team in Dubai will review your requirements and reach out within 24 hours.
          </p>
          <div className="pt-2">
            <button
              onClick={handleReset}
              className="text-xs font-mono uppercase tracking-wider text-terracotta font-bold hover:underline"
            >
              Submit Another Project Enquiry →
            </button>
          </div>
        </div>
      )}

      {/* Missing Backend Endpoint Notice with Direct Mailto Fallback */}
      {submissionState === 'unconfigured' && (
        <div className="p-8 bg-soft-cream/60 border border-charcoal/20 text-charcoal space-y-4 mb-6">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-terracotta" />
            <h3 className="text-lg font-display font-bold text-charcoal">
              Enquiry Ready for Dispatch
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
            Your enquiry details have been verified and packaged. Since the production server endpoint is currently awaiting configuration in <code className="bg-charcoal/10 px-1.5 py-0.5 font-mono text-xs">.env</code>, you can transmit your enquiry directly to our directors via your email client below without re-typing.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href={generateMailtoUrl(formData)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-colors shadow-sm"
            >
              <Mail className="w-4 h-4" />
              <span>Send via Email Client (hello@confettiplanner.ae)</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmissionState(null)}
              className="text-xs text-charcoal-500 hover:text-charcoal font-medium underline"
            >
              Back to form
            </button>
          </div>
        </div>
      )}

      {/* Server Error State */}
      {submissionState === 'error' && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-center gap-2 mb-6">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{submissionError}</span>
        </div>
      )}

      {/* Form (only shown if not in success state) */}
      {submissionState !== 'success' && (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          
          {/* Row 1: Full Name & Company Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="fullName" className="block text-xs font-semibold text-charcoal mb-1.5">
                Full Name <span className="text-terracotta">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                aria-invalid={errors.fullName ? 'true' : 'false'}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                className={`w-full px-4 py-3 text-sm bg-warm-white border transition-colors ${
                  errors.fullName
                    ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                    : 'border-charcoal/20 focus:border-terracotta focus:ring-1 focus:ring-terracotta'
                } outline-none text-charcoal`}
                placeholder="e.g. Sarah Jenkins"
              />
              {errors.fullName && (
                <p id="fullName-error" className="mt-1 text-xs text-red-500">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="companyName" className="block text-xs font-semibold text-charcoal mb-1.5">
                Company Name
              </label>
              <input
                id="companyName"
                type="text"
                autoComplete="organization"
                value={formData.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                className="w-full px-4 py-3 text-sm bg-warm-white border border-charcoal/20 focus:border-terracotta focus:ring-1 focus:ring-terracotta outline-none text-charcoal transition-colors"
                placeholder="e.g. Acme Corporation"
              />
            </div>
          </div>

          {/* Row 2: Business Email & Phone Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-charcoal mb-1.5">
                Business Email <span className="text-terracotta">*</span>
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`w-full px-4 py-3 text-sm bg-warm-white border transition-colors ${
                  errors.email
                    ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                    : 'border-charcoal/20 focus:border-terracotta focus:ring-1 focus:ring-terracotta'
                } outline-none text-charcoal`}
                placeholder="name@company.ae"
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-xs text-red-500">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-charcoal mb-1.5">
                Phone Number <span className="text-terracotta">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                aria-invalid={errors.phone ? 'true' : 'false'}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                className={`w-full px-4 py-3 text-sm bg-warm-white border transition-colors ${
                  errors.phone
                    ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                    : 'border-charcoal/20 focus:border-terracotta focus:ring-1 focus:ring-terracotta'
                } outline-none text-charcoal`}
                placeholder="+971 50 000 0000"
              />
              {errors.phone && (
                <p id="phone-error" className="mt-1 text-xs text-red-500">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          {/* Row 3: Service Required & Event Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="service" className="block text-xs font-semibold text-charcoal mb-1.5">
                Service Required <span className="text-terracotta">*</span>
              </label>
              <select
                id="service"
                value={formData.service}
                onChange={(e) => handleChange('service', e.target.value)}
                aria-invalid={errors.service ? 'true' : 'false'}
                aria-describedby={errors.service ? 'service-error' : undefined}
                className={`w-full px-4 py-3 text-sm bg-warm-white border transition-colors ${
                  errors.service
                    ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                    : 'border-charcoal/20 focus:border-terracotta focus:ring-1 focus:ring-terracotta'
                } outline-none text-charcoal cursor-pointer`}
              >
                <option value="" disabled>Select a service discipline...</option>
                {SERVICES.map((srv) => (
                  <option key={srv} value={srv}>{srv}</option>
                ))}
              </select>
              <ServiceEnquiryHint selectedService={formData.service} />
              {errors.service && (
                <p id="service-error" className="mt-1 text-xs text-red-500">
                  {errors.service}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="location" className="block text-xs font-semibold text-charcoal mb-1.5">
                Event Location <span className="text-terracotta">*</span>
              </label>
              <select
                id="location"
                value={formData.location}
                onChange={(e) => handleChange('location', e.target.value)}
                aria-invalid={errors.location ? 'true' : 'false'}
                aria-describedby={errors.location ? 'location-error' : undefined}
                className={`w-full px-4 py-3 text-sm bg-warm-white border transition-colors ${
                  errors.location
                    ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                    : 'border-charcoal/20 focus:border-terracotta focus:ring-1 focus:ring-terracotta'
                } outline-none text-charcoal cursor-pointer`}
              >
                <option value="" disabled>Select event location...</option>
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
              {errors.location && (
                <p id="location-error" className="mt-1 text-xs text-red-500">
                  {errors.location}
                </p>
              )}
            </div>
          </div>

          {/* Row 4: Expected Event Date & Estimated Attendees */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="eventDate" className="block text-xs font-semibold text-charcoal mb-1.5">
                Expected Event Date
              </label>
              <input
                id="eventDate"
                type="text"
                value={formData.eventDate}
                onChange={(e) => handleChange('eventDate', e.target.value)}
                className="w-full px-4 py-3 text-sm bg-warm-white border border-charcoal/20 focus:border-terracotta focus:ring-1 focus:ring-terracotta outline-none text-charcoal transition-colors"
                placeholder="e.g. Q4 2026 or Specific Date"
              />
            </div>

            <div>
              <label htmlFor="attendees" className="block text-xs font-semibold text-charcoal mb-1.5">
                Estimated Attendees <span className="text-charcoal-400 font-normal">(Optional)</span>
              </label>
              <input
                id="attendees"
                type="text"
                value={formData.attendees}
                onChange={(e) => handleChange('attendees', e.target.value)}
                className="w-full px-4 py-3 text-sm bg-warm-white border border-charcoal/20 focus:border-terracotta focus:ring-1 focus:ring-terracotta outline-none text-charcoal transition-colors"
                placeholder="e.g. 250 - 500 guests"
              />
            </div>
          </div>

          {/* Full Width: Project Details */}
          <div>
            <label htmlFor="projectDetails" className="block text-xs font-semibold text-charcoal mb-1.5">
              Tell Us About Your Project <span className="text-terracotta">*</span>
            </label>
            <textarea
              id="projectDetails"
              rows={4}
              value={formData.projectDetails}
              onChange={(e) => handleChange('projectDetails', e.target.value)}
              aria-invalid={errors.projectDetails ? 'true' : 'false'}
              aria-describedby={errors.projectDetails ? 'projectDetails-error' : undefined}
              className={`w-full px-4 py-3 text-sm bg-warm-white border transition-colors ${
                errors.projectDetails
                  ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                  : 'border-charcoal/20 focus:border-terracotta focus:ring-1 focus:ring-terracotta'
              } outline-none text-charcoal leading-relaxed`}
              placeholder="Tell us about your event, objectives, venue, timeline or any specific requirements..."
            />
            {errors.projectDetails && (
              <p id="projectDetails-error" className="mt-1 text-xs text-red-500">
                {errors.projectDetails}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative inline-flex items-center justify-center gap-3 w-full sm:w-auto px-9 py-4 bg-terracotta hover:bg-terracotta-600 disabled:opacity-75 text-white font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Validating &amp; Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Your Enquiry</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>

            {/* Privacy Reassurance */}
            <p className="mt-4 text-[11px] text-charcoal-500 leading-normal">
              Your information will only be used to respond to your enquiry, as described in our{' '}
              <a href="#privacy" className="underline hover:text-terracotta transition-colors">
                Privacy Policy
              </a>.
            </p>
          </div>

        </form>
      )}

    </div>
  );
}
