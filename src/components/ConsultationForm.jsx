import { useState } from 'react';
import { ArrowRight, Check, Loader2, RotateCcw } from 'lucide-react';
import {
  CREATOR_CONTACT_EMAIL,
  getCurrencyForRegion,
  submitConsultationRequest,
} from '../services/consultationService';
import { validateEmailAddress } from '../utils/emailValidation';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  projectRegion: '',
  projectLocation: '',
  projectType: 'Residential Interior',
  budget: '',
  description: '',
  botcheck: false,
};

const PROJECT_REGIONS = ['India', 'International'];

const PROJECT_TYPES = [
  'Residential Interior',
  'Commercial Interior',
  'Interior Styling',
  'Full Architectural Concept',
];

const BUDGET_OPTIONS_BY_REGION = {
  India: [
    'Below ₹5 lakh',
    '₹5–15 lakh',
    '₹15–30 lakh',
    '₹30–50 lakh',
    '₹50 lakh–₹1 crore',
    'Above ₹1 crore',
    'To be discussed',
  ],
  International: [
    'Below $10,000',
    '$10,000–$25,000',
    '$25,000–$50,000',
    '$50,000–$100,000',
    '$100,000–$250,000',
    'Above $250,000',
    'To be discussed',
  ],
};

export default function ConsultationForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [emailSuggestion, setEmailSuggestion] = useState(null);
  const [confirmedEmail, setConfirmedEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [submitError, setSubmitError] = useState('');

  const availableBudgets = BUDGET_OPTIONS_BY_REGION[values.projectRegion] || [];

  const evaluateEmailField = (rawEmail, { showTypoBlockError = false } = {}) => {
    const check = validateEmailAddress(rawEmail);

    if (!check.valid) {
      setEmailSuggestion(null);
      return { valid: false, error: check.error, trimmedEmail: check.email };
    }

    if (check.suggestion && confirmedEmail !== check.email) {
      setEmailSuggestion(check.suggestion);
      return {
        valid: false,
        error: showTypoBlockError
          ? 'Please confirm your email domain or apply the suggested correction.'
          : '',
        trimmedEmail: check.email,
      };
    }

    setEmailSuggestion(null);
    return { valid: true, error: '', trimmedEmail: check.email };
  };

  const validate = () => {
    const nextErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const emailCheck = evaluateEmailField(values.email, { showTypoBlockError: true });
    if (!emailCheck.valid && emailCheck.error) {
      nextErrors.email = emailCheck.error;
    }

    if (!values.projectRegion) {
      nextErrors.projectRegion = 'Please select a project region.';
    }
    if (!values.budget) {
      nextErrors.budget = 'Please select an estimated budget.';
    }
    if (!values.description.trim() || values.description.trim().length < 15) {
      nextErrors.description =
        'Please share a brief overview of your space, timeline, or goals (at least 15 characters).';
    }
    return { nextErrors, emailValid: emailCheck.valid, trimmedEmail: emailCheck.trimmedEmail };
  };

  const handleChange = (field) => (event) => {
    const nextVal = event.target.type === 'checkbox' ? event.target.checked : event.target.value;

    if (field === 'projectRegion') {
      // Reset budget whenever region changes to avoid stale currency selection
      setValues((prev) => ({
        ...prev,
        projectRegion: nextVal,
        budget: '',
      }));
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated.projectRegion;
        delete updated.budget;
        return updated;
      });
      return;
    }

    if (field === 'email') {
      setValues((prev) => ({ ...prev, email: nextVal }));
      if (confirmedEmail && nextVal.trim() !== confirmedEmail) {
        setConfirmedEmail('');
      }
      setEmailSuggestion(null);
      if (errors.email) {
        setErrors((prev) => {
          const updated = { ...prev };
          delete updated.email;
          return updated;
        });
      }
      return;
    }

    setValues((prev) => ({ ...prev, [field]: nextVal }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleEmailBlur = (event) => {
    const rawValue = event?.target?.value ?? values.email;
    const trimmed = rawValue.trim();
    if (trimmed !== rawValue) {
      setValues((prev) => ({ ...prev, email: trimmed }));
    }
    if (!trimmed) {
      setEmailSuggestion(null);
      return;
    }

    const emailCheck = evaluateEmailField(trimmed, { showTypoBlockError: false });
    setErrors((prev) => {
      const updated = { ...prev };
      if (!emailCheck.valid && emailCheck.error) {
        updated.email = emailCheck.error;
      } else {
        delete updated.email;
      }
      return updated;
    });
  };

  const handleApplySuggestion = () => {
    if (!emailSuggestion) return;
    setValues((prev) => ({ ...prev, email: emailSuggestion }));
    setEmailSuggestion(null);
    setConfirmedEmail('');
    setErrors((prev) => {
      const updated = { ...prev };
      delete updated.email;
      return updated;
    });
  };

  const handleConfirmUnusualDomain = () => {
    const trimmed = values.email.trim();
    setValues((prev) => ({ ...prev, email: trimmed }));
    setConfirmedEmail(trimmed);
    setEmailSuggestion(null);
    setErrors((prev) => {
      const updated = { ...prev };
      delete updated.email;
      return updated;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitError('');

    const { nextErrors, emailValid, trimmedEmail } = validate();
    if (trimmedEmail !== values.email) {
      setValues((prev) => ({ ...prev, email: trimmedEmail }));
    }

    if (Object.keys(nextErrors).length > 0 || !emailValid) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitConsultationRequest({
        ...values,
        email: trimmedEmail,
      });
      if (result.success) {
        setSubmissionResult({
          fullName: values.fullName.trim(),
          projectType: values.projectType,
          projectRegion: values.projectRegion,
          projectLocation: values.projectLocation.trim(),
          currency: getCurrencyForRegion(values.projectRegion),
          budget: values.budget,
        });
        setValues(INITIAL_VALUES);
        setErrors({});
        setEmailSuggestion(null);
        setConfirmedEmail('');
      }
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : 'Unable to submit your enquiry right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setEmailSuggestion(null);
    setConfirmedEmail('');
    setSubmissionResult(null);
    setSubmitError('');
  };

  if (submissionResult) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#282820]/15 bg-[#FFFFFF]/65 p-8 md:p-10"
      >
        <div className="flex h-10 w-10 items-center justify-center border border-[#777D65]/40 text-[#777D65]">
          <Check className="h-4 w-4" />
        </div>

        <p className="mt-6 text-[0.6875rem] tracking-[0.2em] text-[#282820]/75 uppercase">
          Enquiry Received
        </p>
        <h3 className="font-editorial mt-2 text-3xl font-normal text-[#282820]">
          Thank you, {submissionResult.fullName}.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#282820]/80">
          Your enquiry has been sent successfully. We appreciate you reaching out regarding AUREL and
          will review your project details shortly.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-[#282820]/10 pt-5 text-xs sm:grid-cols-3">
          <div>
            <dt className="tracking-[0.14em] text-[#282820]/75 uppercase">Project Type</dt>
            <dd className="mt-1 text-sm text-[#282820]">{submissionResult.projectType}</dd>
          </div>
          <div>
            <dt className="tracking-[0.14em] text-[#282820]/75 uppercase">Region</dt>
            <dd className="mt-1 text-sm text-[#282820]">
              {submissionResult.projectLocation
                ? `${submissionResult.projectRegion} (${submissionResult.projectLocation})`
                : submissionResult.projectRegion}
            </dd>
          </div>
          <div>
            <dt className="tracking-[0.14em] text-[#282820]/75 uppercase">
              Estimated Budget ({submissionResult.currency})
            </dt>
            <dd className="mt-1 text-sm text-[#282820]">{submissionResult.budget}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={handleReset}
          className="mt-8 inline-flex items-center gap-2 border border-[#282820]/25 px-5 py-3 text-xs tracking-[0.16em] text-[#282820] uppercase transition-colors hover:border-[#282820] hover:bg-[#282820] hover:text-[#F4F0E8]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Send Another Enquiry</span>
        </button>
      </div>
    );
  }

  const emailDescribedBy = [
    errors.email ? 'email-error' : null,
    emailSuggestion ? 'email-suggestion' : null,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <form onSubmit={handleSubmit} noValidate className="relative space-y-7">
      {/* Web3Forms botcheck honeypot */}
      <input
        type="checkbox"
        name="botcheck"
        checked={values.botcheck}
        onChange={handleChange('botcheck')}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 opacity-0"
      />

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-[0.6875rem] tracking-[0.18em] text-[#282820]/75 uppercase"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={handleChange('fullName')}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            placeholder="Elena Vance"
            className="mt-2 w-full border-b border-[#282820]/25 bg-transparent py-3 text-sm text-[#282820] placeholder:text-[#282820]/35 transition-colors focus:border-[#282820] focus:outline-none"
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-[#8C3B2B]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-[0.6875rem] tracking-[0.18em] text-[#282820]/75 uppercase"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleChange('email')}
            onBlur={handleEmailBlur}
            aria-invalid={Boolean(errors.email || emailSuggestion)}
            aria-describedby={emailDescribedBy || undefined}
            placeholder="name@domain.com"
            className="mt-2 w-full border-b border-[#282820]/25 bg-transparent py-3 text-sm text-[#282820] placeholder:text-[#282820]/35 transition-colors focus:border-[#282820] focus:outline-none"
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-[#8C3B2B]">
              {errors.email}
            </p>
          )}
          {emailSuggestion && (
            <div
              id="email-suggestion"
              role="status"
              aria-live="polite"
              className="mt-2 border-l-2 border-[#A38D73] bg-[#D5C8B6]/25 px-3 py-2 text-xs text-[#282820]"
            >
              <span>
                Did you mean{' '}
                <button
                  type="button"
                  onClick={handleApplySuggestion}
                  className="font-medium underline underline-offset-2 transition-colors hover:text-[#777D65]"
                >
                  {emailSuggestion}
                </button>
                ?
              </span>
              <button
                type="button"
                onClick={handleConfirmUnusualDomain}
                className="ml-3 border-b border-[#282820]/35 text-[0.6875rem] tracking-[0.06em] text-[#282820]/75 uppercase transition-colors hover:border-[#282820] hover:text-[#282820]"
              >
                Keep as entered
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <label
            htmlFor="projectRegion"
            className="block text-[0.6875rem] tracking-[0.18em] text-[#282820]/75 uppercase"
          >
            Project Region *
          </label>
          <select
            id="projectRegion"
            name="projectRegion"
            required
            value={values.projectRegion}
            onChange={handleChange('projectRegion')}
            aria-invalid={Boolean(errors.projectRegion)}
            aria-describedby={errors.projectRegion ? 'projectRegion-error' : undefined}
            className="mt-2 w-full border-b border-[#282820]/25 bg-[#F4F0E8] py-3 text-sm text-[#282820] transition-colors focus:border-[#282820] focus:outline-none"
          >
            <option value="">Select region</option>
            {PROJECT_REGIONS.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
          {errors.projectRegion && (
            <p id="projectRegion-error" className="mt-1.5 text-xs text-[#8C3B2B]">
              {errors.projectRegion}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="projectLocation"
            className="block text-[0.6875rem] tracking-[0.18em] text-[#282820]/75 uppercase"
          >
            Project Location
          </label>
          <input
            id="projectLocation"
            name="projectLocation"
            type="text"
            value={values.projectLocation}
            onChange={handleChange('projectLocation')}
            placeholder="City, State or Country"
            className="mt-2 w-full border-b border-[#282820]/25 bg-transparent py-3 text-sm text-[#282820] placeholder:text-[#282820]/35 transition-colors focus:border-[#282820] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <label
            htmlFor="projectType"
            className="block text-[0.6875rem] tracking-[0.18em] text-[#282820]/75 uppercase"
          >
            Project Type
          </label>
          <select
            id="projectType"
            name="projectType"
            value={values.projectType}
            onChange={handleChange('projectType')}
            className="mt-2 w-full border-b border-[#282820]/25 bg-[#F4F0E8] py-3 text-sm text-[#282820] transition-colors focus:border-[#282820] focus:outline-none"
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="budget"
            className="block text-[0.6875rem] tracking-[0.18em] text-[#282820]/75 uppercase"
          >
            Estimated Budget *
            {values.projectRegion ? ` (${getCurrencyForRegion(values.projectRegion)})` : ''}
          </label>
          <select
            id="budget"
            name="budget"
            required
            disabled={!values.projectRegion}
            value={values.budget}
            onChange={handleChange('budget')}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={errors.budget ? 'budget-error' : undefined}
            className="mt-2 w-full border-b border-[#282820]/25 bg-[#F4F0E8] py-3 text-sm text-[#282820] transition-colors focus:border-[#282820] focus:outline-none disabled:cursor-not-allowed disabled:text-[#282820]/45"
          >
            <option value="">
              {values.projectRegion ? 'Select estimated budget' : 'Select project region first'}
            </option>
            {availableBudgets.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.budget && (
            <p id="budget-error" className="mt-1.5 text-xs text-[#8C3B2B]">
              {errors.budget}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-[0.6875rem] tracking-[0.18em] text-[#282820]/75 uppercase"
        >
          Project Description *
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          required
          value={values.description}
          onChange={handleChange('description')}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'description-error' : undefined}
          placeholder="Tell us about your architectural setting, desired atmosphere, and expected timeline..."
          className="mt-2 w-full resize-y border-b border-[#282820]/25 bg-transparent py-3 text-sm leading-relaxed text-[#282820] placeholder:text-[#282820]/35 transition-colors focus:border-[#282820] focus:outline-none"
        />
        {errors.description && (
          <p id="description-error" className="mt-1.5 text-xs text-[#8C3B2B]">
            {errors.description}
          </p>
        )}
      </div>

      {submitError && (
        <p role="alert" className="text-xs text-[#8C3B2B]">
          {submitError}
        </p>
      )}

      <div className="space-y-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex w-full items-center justify-center gap-3 border border-[#282820] bg-[#282820] px-8 py-4 text-xs tracking-[0.18em] text-[#F4F0E8] uppercase transition-all duration-300 hover:bg-transparent hover:text-[#282820] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </>
          )}
        </button>

        <p className="text-xs leading-relaxed text-[#282820]/75">
          Website creator&apos;s contact:{' '}
          <a
            href={`mailto:${CREATOR_CONTACT_EMAIL}`}
            className="border-b border-[#282820]/30 pb-0.5 text-[#282820] transition-colors hover:border-[#282820]"
          >
            {CREATOR_CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </form>
  );
}
