import React, { useState } from 'react';
import {
  YEAR_OF_STUDY_OPTIONS,
  isRegistrationAvailable,
} from '../../data/upcomingEventsData';
import {
  submitEventRegistration,
  validateRegistrationFields,
} from '../../services/eventRegistration';
import { PixelLock, PixelStar } from '../tenure/PixelArt';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  collegeName: '',
  contactNumber: '',
  yearOfStudy: '',
  branch: '',
};

export function EventRegistrationForm({ event, onRegistered }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [result, setResult] = useState(null);

  const canRegister = isRegistrationAvailable(event.status);
  const modeBadge = event.registrationEndpoint
    ? 'LIVE REGISTRATION'
    : event.registrationUrl
      ? 'OFFICIAL FORM LINK READY'
      : 'SAMPLE MODE — NO BACKEND CONNECTED';

  if (!canRegister) {
    return (
      <div className="event-reg-blocked" role="status">
        <PixelLock size={34} />
        <div>
          <h4>
            {event.status === 'Full'
              ? 'REGISTRATION FULL'
              : 'REGISTRATION CLOSED'}
          </h4>
          <p>
            {event.status === 'Full'
              ? 'All available seats for this event have been filled. Registration is currently disabled.'
              : 'Registration for this event is closed. Keep exploring Event World for other upcoming adventures!'}
          </p>
        </div>
      </div>
    );
  }

  const handleChange = (field) => (e) => {
    const nextValue = e.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateRegistrationFields(values);
    setErrors(validationErrors);
    setSubmitError('');

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitEventRegistration(event, values);
      setResult(response);
      if (onRegistered) {
        onRegistered(response);
      }
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not complete registration. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div
        className={`event-reg-result is-${result.mode}`}
        role="status"
        aria-live="polite"
      >
        <div className="event-reg-result-head">
          <PixelStar size={26} />
          <h4>{result.title}</h4>
        </div>
        <p>{result.message}</p>

        <div className="event-reg-summary">
          <span>
            <strong>Name:</strong> {values.fullName.trim()}
          </span>
          <span>
            <strong>Email:</strong> {values.email.trim()}
          </span>
          <span>
            <strong>College:</strong> {values.collegeName.trim()}
          </span>
          <span>
            <strong>Phone:</strong> {values.contactNumber.trim()}
          </span>
          <span>
            <strong>Year:</strong> {values.yearOfStudy}
          </span>
          <span>
            <strong>Branch:</strong> {values.branch.trim()}
          </span>
        </div>

        <div className="event-reg-result-actions">
          {result.mode === 'external' && result.url && (
            <a
              href={result.url}
              target="_blank"
              rel="noopener noreferrer"
              className="event-register-btn"
            >
              OPEN OFFICIAL FORM ↗
            </a>
          )}
          <button
            type="button"
            className="event-details-btn"
            onClick={() => {
              setResult(null);
              setValues(INITIAL_VALUES);
            }}
          >
            {result.mode === 'api' ? 'REGISTER ANOTHER' : 'EDIT DETAILS'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="event-reg-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label={`Registration form for ${event.title}`}
    >
      <div className="event-reg-mode-bar">
        <span className="event-reg-mode-pill">{modeBadge}</span>
        {event.registrationDeadline && (
          <span className="event-reg-deadline">
            Deadline: {event.registrationDeadline}
          </span>
        )}
      </div>

      {!event.registrationEndpoint && !event.registrationUrl && (
        <p className="event-reg-note">
          This sample event is not yet linked to a live backend or Google Form.
          You can test full form validation here — no personal data is stored
          or transmitted.
        </p>
      )}

      {submitError && (
        <div className="event-form-alert" role="alert">
          {submitError}
        </div>
      )}

      <div className="event-form-grid">
        <div className="event-field">
          <label htmlFor="reg-full-name">Full Name *</label>
          <input
            id="reg-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g., Aarav Sharma"
            value={values.fullName}
            onChange={handleChange('fullName')}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'err-full-name' : undefined}
          />
          {errors.fullName && (
            <span id="err-full-name" className="event-field-error" role="alert">
              {errors.fullName}
            </span>
          )}
        </div>

        <div className="event-field">
          <label htmlFor="reg-email">Email Address *</label>
          <input
            id="reg-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="e.g., name@college.edu"
            value={values.email}
            onChange={handleChange('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-email' : undefined}
          />
          {errors.email && (
            <span id="err-email" className="event-field-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="event-field">
          <label htmlFor="reg-college">College Name *</label>
          <input
            id="reg-college"
            name="collegeName"
            type="text"
            autoComplete="organization"
            placeholder="e.g., R. C. Patel Institute of Technology"
            value={values.collegeName}
            onChange={handleChange('collegeName')}
            aria-invalid={Boolean(errors.collegeName)}
            aria-describedby={errors.collegeName ? 'err-college' : undefined}
          />
          {errors.collegeName && (
            <span id="err-college" className="event-field-error" role="alert">
              {errors.collegeName}
            </span>
          )}
        </div>

        <div className="event-field">
          <label htmlFor="reg-phone">Contact Number *</label>
          <input
            id="reg-phone"
            name="contactNumber"
            type="tel"
            autoComplete="tel"
            placeholder="e.g., 9876543210"
            value={values.contactNumber}
            onChange={handleChange('contactNumber')}
            aria-invalid={Boolean(errors.contactNumber)}
            aria-describedby={errors.contactNumber ? 'err-phone' : undefined}
          />
          {errors.contactNumber && (
            <span id="err-phone" className="event-field-error" role="alert">
              {errors.contactNumber}
            </span>
          )}
        </div>

        <div className="event-field">
          <label htmlFor="reg-year">Year of Study *</label>
          <select
            id="reg-year"
            name="yearOfStudy"
            value={values.yearOfStudy}
            onChange={handleChange('yearOfStudy')}
            aria-invalid={Boolean(errors.yearOfStudy)}
            aria-describedby={errors.yearOfStudy ? 'err-year' : undefined}
          >
            <option value="">Select year...</option>
            {YEAR_OF_STUDY_OPTIONS.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          {errors.yearOfStudy && (
            <span id="err-year" className="event-field-error" role="alert">
              {errors.yearOfStudy}
            </span>
          )}
        </div>

        <div className="event-field">
          <label htmlFor="reg-branch">Branch / Department *</label>
          <input
            id="reg-branch"
            name="branch"
            type="text"
            placeholder="e.g., Computer Engineering"
            value={values.branch}
            onChange={handleChange('branch')}
            aria-invalid={Boolean(errors.branch)}
            aria-describedby={errors.branch ? 'err-branch' : undefined}
          />
          {errors.branch && (
            <span id="err-branch" className="event-field-error" role="alert">
              {errors.branch}
            </span>
          )}
        </div>
      </div>

      <div className="event-reg-submit-row">
        <button
          type="submit"
          className="event-register-btn event-register-btn--lg"
          disabled={submitting}
        >
          {submitting ? 'VALIDATING...' : 'SUBMIT REGISTRATION ▶'}
        </button>
      </div>
    </form>
  );
}
