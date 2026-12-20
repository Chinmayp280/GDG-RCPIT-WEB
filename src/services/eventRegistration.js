/**
 * Configurable event registration service.
 *
 * The current repository has no backend, database, or API integration.
 * This helper keeps the UI ready for future integration without falsely
 * claiming that registrations were saved or submitted when no endpoint exists.
 */

export function validateRegistrationFields(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter at least 2 characters.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Enter a valid email address (e.g., name@college.edu).';
  }

  if (!values.collegeName.trim()) {
    errors.collegeName = 'College name is required.';
  }

  const digits = values.contactNumber.replace(/[\s\-()]/g, '');
  if (!digits) {
    errors.contactNumber = 'Contact number is required.';
  } else if (!/^\+?\d{10,15}$/.test(digits)) {
    errors.contactNumber =
      'Enter a valid contact number (10 to 15 digits).';
  }

  if (!values.yearOfStudy.trim()) {
    errors.yearOfStudy = 'Please select your year of study.';
  }

  if (!values.branch.trim()) {
    errors.branch = 'Branch / Department is required.';
  }

  return errors;
}

export async function submitEventRegistration(event, formValues) {
  const payload = {
    eventId: event.id,
    eventTitle: event.title,
    fullName: formValues.fullName.trim(),
    email: formValues.email.trim(),
    collegeName: formValues.collegeName.trim(),
    contactNumber: formValues.contactNumber.trim(),
    yearOfStudy: formValues.yearOfStudy.trim(),
    branch: formValues.branch.trim(),
    submittedAt: new Date().toISOString(),
  };

  // 1. Live backend endpoint (when configured on the event)
  if (event.registrationEndpoint) {
    const response = await fetch(event.registrationEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(
        `Registration server responded with status ${response.status}. Please try again.`
      );
    }

    return {
      mode: 'api',
      submitted: true,
      title: 'REGISTRATION CONFIRMED!',
      message: `Your registration for ${event.title} has been submitted successfully.`,
    };
  }

  // 2. External official registration form (e.g., Google Form URL)
  if (event.registrationUrl) {
    return {
      mode: 'external',
      submitted: false,
      url: event.registrationUrl,
      title: 'DETAILS VALIDATED — CONTINUE TO OFFICIAL FORM',
      message:
        'No direct backend is connected in this app. Your details passed validation — please finish submitting on the official registration form below.',
    };
  }

  // 3. Unconfigured placeholder event (honest dry-run — no fake storage)
  return {
    mode: 'unconfigured',
    submitted: false,
    title: 'VALIDATION PASSED — NO LIVE SUBMISSION',
    message:
      'No backend API or official registration URL is configured for this sample event yet. Your details were validated locally and were NOT permanently saved or submitted. Add registrationUrl or registrationEndpoint in src/data/upcomingEventsData.js to enable live registrations.',
  };
}
