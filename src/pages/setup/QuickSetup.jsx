
import { useState } from 'react';
import {
  Dumbbell,
  Building2,
  UserRound,
  Wallet,
  Settings2,
  Check,
  ChevronLeft,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

import './QuickSetup.css';

const initialValues = {
  gymName: '',
  ownerName: '',
  phone: '',
  city: '',
  address: '',
  monthlyFee: '2000',
  duration: '30',
  dueDay: '1',
  currency: 'PKR',
  language: 'English',
  timezone: 'Asia/Karachi',
  reminderDays: '3'
};

const steps = [
  { title: 'Gym Information', subtitle: 'Tell us about your gym', icon: Building2 },
  { title: 'Membership & Fees', subtitle: 'Configure your fee defaults', icon: Wallet },
  { title: 'Preferences', subtitle: 'Personalize your workspace', icon: Settings2 },
  { title: 'Review & Finish', subtitle: 'Confirm your configuration', icon: Check }
];

// COMPONENTS OUTSIDE QUICKSETUP
function Field({
  label,
  name,
  placeholder,
  type = 'text',
  required = false,
  values,
  errors,
  onChange
}) {
  return (
    <div className="setup-field">
      <label htmlFor={name}>
        {label}
        {required && <span className="setup-required"> *</span>}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={values[name]}
        onChange={onChange}
        placeholder={placeholder}
        min={type === 'number' ? 1 : undefined}
        className={errors[name] ? 'has-error' : ''}
      />

      {errors[name] && (
        <span className="setup-error">{errors[name]}</span>
      )}
    </div>
  );
}

function SelectField({ label, name, options, values, onChange }) {
  return (
    <div className="setup-field">
      <label htmlFor={name}>{label}</label>

      <select
        id={name}
        name={name}
        value={values[name]}
        onChange={onChange}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function ReviewRow({ label, value }) {
  return (
    <div className="setup-review-row">
      <span>{label}</span>
      <strong>{value || 'Not provided'}</strong>
    </div>
  );
}

function QuickSetup({ onComplete, ownerDetails }) {
  const [step, setStep] = useState(0);
const [values, setValues] = useState(() => ({
  ...initialValues,
  ownerName: ownerDetails?.fullName || initialValues.ownerName,
  phone: ownerDetails?.phone || initialValues.phone
}));
  const [errors, setErrors] = useState({});
  const [completed, setCompleted] = useState(false);

  const updateField = (e) => {
    const { name, value } = e.target;

    setValues((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ''
    }));
  };

  const validateStep = () => {
    const newErrors = {};

    if (step === 0) {
      if (values.gymName.trim().length < 2) {
        newErrors.gymName = 'Enter your gym name.';
      }

      if (values.ownerName.trim().length < 2) {
        newErrors.ownerName = 'Enter the owner name.';
      }

      const phoneDigits = values.phone.replace(/\D/g, '');

      if (phoneDigits.length < 7 || phoneDigits.length > 15) {
        newErrors.phone = 'Enter a valid phone number.';
      }

      if (values.city.trim().length < 2) {
        newErrors.city = 'Enter your city.';
      }
    }

    if (step === 1) {
      if (
        !Number.isFinite(Number(values.monthlyFee)) ||
        Number(values.monthlyFee) <= 0
      ) {
        newErrors.monthlyFee = 'Enter a valid monthly fee.';
      }

      if (
        !Number.isInteger(Number(values.duration)) ||
        Number(values.duration) < 1
      ) {
        newErrors.duration = 'Enter a valid duration.';
      }

      if (
        !Number.isInteger(Number(values.dueDay)) ||
        Number(values.dueDay) < 1 ||
        Number(values.dueDay) > 28
      ) {
        newErrors.dueDay = 'Choose a day between 1 and 28.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = (e) => {
    e.preventDefault();

    if (!validateStep()) return;

    if (step < steps.length - 1) {
      setStep((current) => current + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleBack = () => {
    setErrors({});
    setStep((current) => Math.max(0, current - 1));
  };

  if (completed) {
    return (
      <main className="setup-page">
        <div className="setup-complete-card">
          <div className="setup-complete-icon">
            <CheckCircle2 size={38} />
          </div>

          <span className="setup-eyebrow">SETUP COMPLETED</span>

          <h1>You're all set!</h1>

          <p>
            Your initial gym configuration has been completed.
          </p>

          <div className="setup-complete-summary">
            <ReviewRow label="Gym Name" value={values.gymName} />
            <ReviewRow label="Owner" value={values.ownerName} />
            <ReviewRow
              label="Monthly Fee"
              value={`${values.currency} ${Number(values.monthlyFee).toLocaleString()}`}
            />
          </div>

          <p className="setup-demo-note">
            This is a frontend preview. Saving to your account
            will be connected during backend integration.
          </p>
          <button
  type="button"
  className="setup-continue-button setup-complete-action"
  onClick={() => onComplete?.(values)}
>
  Go to Dashboard
  <ChevronRight size={18} />
</button>
        </div>
      </main>
    );
  }

  const CurrentIcon = steps[step].icon;

  return (
    <main className="setup-page">
      <div className="setup-container">

        <header className="setup-header">
          <div className="setup-brand">
            <div className="setup-brand-icon">
              <Dumbbell size={23} />
            </div>

            <span>GYM MANAGEMENT</span>
          </div>

          <span className="setup-header-label">
            INITIAL CONFIGURATION
          </span>
        </header>

        <div className="setup-intro">
          <span className="setup-eyebrow">LET'S GET STARTED</span>

          <h1>Set up your gym</h1>

          <p>
            Configure your gym details and preferences
            to get your workspace ready.
          </p>
        </div>

        <section className="setup-card">

          <div className="setup-progress">
            <div className="setup-progress-heading">
              <span>Setup Progress</span>
              <strong>
                {Math.round(((step + 1) / steps.length) * 100)}%
              </strong>
            </div>

            <div className="setup-progress-track">
              <div
                className="setup-progress-fill"
                style={{
                  width: `${((step + 1) / steps.length) * 100}%`
                }}
              />
            </div>

            <div className="setup-step-list">
              {steps.map((item, index) => {
                const StepIcon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`setup-step ${
                      index === step ? 'active' : ''
                    } ${index < step ? 'completed' : ''}`}
                  >
                    <div className="setup-step-icon">
                      {index < step
                        ? <Check size={17} />
                        : <StepIcon size={17} />
                      }
                    </div>

                    <span>{item.title}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <form className="setup-form" onSubmit={handleContinue}>

            <div className="setup-section-heading">
              <div className="setup-section-icon">
                <CurrentIcon size={21} />
              </div>

              <div>
                <h2>{steps[step].title}</h2>
                <p>{steps[step].subtitle}</p>
              </div>
            </div>

            {step === 0 && (
              <div className="setup-form-grid">

                <Field
                  label="Gym Name"
                  name="gymName"
                  placeholder="e.g. Elite Fitness Center"
                  required
                  values={values}
                  errors={errors}
                  onChange={updateField}
                />

                <Field
                  label="Owner Name"
                  name="ownerName"
                  placeholder="Enter owner's full name"
                  required
                  values={values}
                  errors={errors}
                  onChange={updateField}
                />

                <Field
                  label="Contact Number"
                  name="phone"
                  placeholder="+92 300 1234567"
                  type="tel"
                  required
                  values={values}
                  errors={errors}
                  onChange={updateField}
                />

                <Field
                  label="City"
                  name="city"
                  placeholder="e.g. Karachi"
                  required
                  values={values}
                  errors={errors}
                  onChange={updateField}
                />

                <div className="setup-field setup-full-width">
                  <label htmlFor="address">Gym Address</label>

                  <textarea
                    id="address"
                    name="address"
                    value={values.address}
                    onChange={updateField}
                    placeholder="Enter your gym's complete address (optional)"
                    rows={3}
                  />
                </div>

              </div>
            )}

            {step === 1 && (
              <div className="setup-form-grid">

                <Field
                  label="Default Monthly Fee"
                  name="monthlyFee"
                  placeholder="2000"
                  type="number"
                  required
                  values={values}
                  errors={errors}
                  onChange={updateField}
                />

                <Field
                  label="Membership Duration (Days)"
                  name="duration"
                  placeholder="30"
                  type="number"
                  required
                  values={values}
                  errors={errors}
                  onChange={updateField}
                />

                <Field
                  label="Default Due Day"
                  name="dueDay"
                  placeholder="1"
                  type="number"
                  required
                  values={values}
                  errors={errors}
                  onChange={updateField}
                />

                <div className="setup-info-box setup-full-width">
                  <Wallet size={20} />

                  <div>
                    <strong>Flexible payment tracking</strong>
                    <p>
                      Individual member fees and payment arrangements
                      can be adjusted later.
                    </p>
                  </div>
                </div>

              </div>
            )}

            {step === 2 && (
              <div className="setup-form-grid">

                <SelectField
                  label="Currency"
                  name="currency"
                  values={values}
                  onChange={updateField}
                  options={[
                    { value: 'PKR', label: 'PKR - Pakistani Rupee' },
                    { value: 'USD', label: 'USD - US Dollar' },
                    { value: 'AED', label: 'AED - UAE Dirham' },
                    { value: 'GBP', label: 'GBP - British Pound' }
                  ]}
                />

                <SelectField
                  label="Language"
                  name="language"
                  values={values}
                  onChange={updateField}
                  options={[
                    { value: 'English', label: 'English' },
                    { value: 'Roman Urdu', label: 'Roman Urdu' }
                  ]}
                />

                <SelectField
                  label="Timezone"
                  name="timezone"
                  values={values}
                  onChange={updateField}
                  options={[
                    { value: 'Asia/Karachi', label: 'Pakistan (UTC +05:00)' },
                    { value: 'Asia/Dubai', label: 'Dubai (UTC +04:00)' },
                    { value: 'UTC', label: 'UTC' }
                  ]}
                />

                <SelectField
                  label="Payment Reminder"
                  name="reminderDays"
                  values={values}
                  onChange={updateField}
                  options={[
                    { value: '1', label: '1 day before due date' },
                    { value: '3', label: '3 days before due date' },
                    { value: '5', label: '5 days before due date' },
                    { value: '7', label: '7 days before due date' },
                    { value: '0', label: 'No advance reminder' }
                  ]}
                />

                <div className="setup-info-box setup-full-width">
                  <UserRound size={20} />

                  <div>
                    <strong>Your preferences can change anytime</strong>
                    <p>
                      You can update language and notification
                      preferences later from Settings.
                    </p>
                  </div>
                </div>

              </div>
            )}

            {step === 3 && (
              <div className="setup-review">

                <div className="setup-review-group">
                  <h3>
                    <Building2 size={18} />
                    Gym Information
                  </h3>

                  <ReviewRow label="Gym Name" value={values.gymName} />
                  <ReviewRow label="Owner Name" value={values.ownerName} />
                  <ReviewRow label="Contact" value={values.phone} />
                  <ReviewRow label="City" value={values.city} />
                  <ReviewRow label="Address" value={values.address} />
                </div>

                <div className="setup-review-group">
                  <h3>
                    <Wallet size={18} />
                    Membership & Fees
                  </h3>

                  <ReviewRow
                    label="Monthly Fee"
                    value={`${values.currency} ${Number(values.monthlyFee).toLocaleString()}`}
                  />

                  <ReviewRow
                    label="Membership Duration"
                    value={`${values.duration} days`}
                  />

                  <ReviewRow
                    label="Default Due Day"
                    value={`Day ${values.dueDay}`}
                  />
                </div>

                <div className="setup-review-group">
                  <h3>
                    <Settings2 size={18} />
                    Preferences
                  </h3>

                  <ReviewRow label="Language" value={values.language} />
                  <ReviewRow label="Timezone" value={values.timezone} />

                  <ReviewRow
                    label="Reminder"
                    value={
                      values.reminderDays === '0'
                        ? 'Disabled'
                        : `${values.reminderDays} days before`
                    }
                  />
                </div>

                <div className="setup-info-box">
                  <CheckCircle2 size={20} />

                  <div>
                    <strong>Everything looks good?</strong>
                    <p>
                      Complete the setup to finish this configuration.
                    </p>
                  </div>
                </div>

              </div>
            )}

            <div className="setup-form-footer">

              {step > 0 ? (
                <button
                  type="button"
                  className="setup-back-button"
                  onClick={handleBack}
                >
                  <ChevronLeft size={18} />
                  Back
                </button>
              ) : (
                <span className="setup-footer-hint">
                  * Required fields
                </span>
              )}

              <button type="submit" className="setup-continue-button">
                {step === 3 ? 'Complete Setup' : 'Continue'}

                {step === 3
                  ? <Check size={18} />
                  : <ChevronRight size={18} />
                }
              </button>

            </div>

          </form>
        </section>

        <footer className="setup-footer">
          <span>Secure gym workspace configuration</span>
          <span>Step {step + 1} of {steps.length}</span>
        </footer>

      </div>
    </main>
  );
}

export default QuickSetup;
