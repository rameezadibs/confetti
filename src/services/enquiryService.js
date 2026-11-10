/**
 * Confetti Planner - Enquiry Submission Service
 * 
 * Prepares a reusable submission integration that connects to an external
 * form provider (such as Formspree, Web3Forms, or custom backend endpoint)
 * configured via environment variables.
 * 
 * If no endpoint is configured (default local state), it returns a structured
 * status clearly indicating missing configuration rather than displaying
 * a fabricated success message.
 */

export async function submitEventEnquiry(formData) {
  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT;

  // If a real endpoint is configured in environment
  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          companyName: formData.companyName || 'Not Provided',
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          location: formData.location,
          eventDate: formData.eventDate || 'Flexible / TBD',
          attendees: formData.attendees || 'Not Specified',
          projectDetails: formData.projectDetails,
          submittedAt: new Date().toISOString(),
          source: 'Confetti Planner Website /contact'
        })
      });

      if (response.ok) {
        return { success: true };
      } else {
        const errorData = await response.json().catch(() => ({}));
        return { 
          success: false, 
          error: errorData.message || 'Server error occurred during submission. Please try again or email us directly.' 
        };
      }
    } catch (err) {
      return { 
        success: false, 
        error: 'Network connectivity error. Please check your connection or contact us via email.' 
      };
    }
  }

  // When no endpoint is configured in .env, clearly identify the pending configuration
  return {
    success: false,
    isUnconfigured: true,
    message: 'Backend endpoint is pending configuration in .env (VITE_ENQUIRY_ENDPOINT).',
    mailtoFallback: generateMailtoUrl(formData)
  };
}

export function generateMailtoUrl(formData) {
  const subject = encodeURIComponent(`Event Enquiry: ${formData.service || 'Corporate Event'} - ${formData.companyName || formData.fullName}`);
  const body = encodeURIComponent(
`Full Name: ${formData.fullName}
Company: ${formData.companyName || 'N/A'}
Email: ${formData.email}
Phone: ${formData.phone}
Service Required: ${formData.service}
Event Location: ${formData.location}
Expected Event Date: ${formData.eventDate || 'TBD'}
Estimated Attendees: ${formData.attendees || 'N/A'}

Project Details:
${formData.projectDetails}
`
  );

  return `mailto:hello@confettiplanner.ae?subject=${subject}&body=${body}`;
}
