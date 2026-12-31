
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Dumbbell,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Users,
  CreditCard,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';

import './LoginPage.css';
import './SignupPage.css';

const initialValues = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  acceptedTerms: false
};

function SignupPage({ onRegister }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [notice, setNotice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    const { name, value, checked, type } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ''
    }));

    setNotice('');
  };

  const validateForm = () => {
    const nextErrors = {};

    if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter your full name.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    const phoneDigits = values.phone.replace(/\D/g, '');

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      nextErrors.phone = 'Enter a valid phone number.';
    }

    if (values.password.length < 8) {
      nextErrors.password = 'Password must contain at least 8 characters.';
    }

    if (values.confirmPassword !== values.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!values.acceptedTerms) {
      nextErrors.acceptedTerms = 'Please accept the terms to continue.';
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setNotice('');

    if (!validateForm()) return;

    if (!onRegister) {
      setNotice('Registration is not connected yet.');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await onRegister({
        fullName: values.fullName.trim(),
        email: values.email.trim().toLowerCase(),
        phone: values.phone.trim(),
        password: values.password
      });

      if (result?.ok === false) {
        setNotice(result.message || 'Registration could not be completed.');
      }
    } catch (error) {
      setNotice(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-layout signup-layout">

      <section className="login-visual">
        <div className="login-visual-overlay" />

        <div className="login-brand">
          <div className="login-brand-icon">
            <Dumbbell size={27} />
          </div>
          <span>GYM MANAGEMENT</span>
        </div>

        <div className="login-hero-content">
          <span className="login-eyebrow">
            START YOUR JOURNEY
          </span>

          <h1>
            Your Gym.
            <br />
            Your <span>Business.</span>
          </h1>

          <p>
            Create your owner account and bring your gym
            management into one organized workspace.
          </p>

          <div className="login-features">
            <div className="login-feature">
              <span className="login-feature-icon">
                <Users size={21} />
              </span>
              <span>
                <strong>One Owner Account</strong>
                <small>Your workspace, your control</small>
              </span>
            </div>

            <div className="login-feature">
              <span className="login-feature-icon">
                <CreditCard size={21} />
              </span>
              <span>
                <strong>Organized Collections</strong>
                <small>Keep payment records in order</small>
              </span>
            </div>

            <div className="login-feature">
              <span className="login-feature-icon">
                <TrendingUp size={21} />
              </span>
              <span>
                <strong>Built to Grow</strong>
                <small>Manage your gym from one place</small>
              </span>
            </div>
          </div>
        </div>

        <div className="login-visual-footer">
          Simple management. Better control.
        </div>
      </section>

      <section className="login-form-panel signup-form-panel">
        <div className="login-form-container signup-form-container">

          <div className="login-mobile-brand">
            <div className="login-brand-icon">
              <Dumbbell size={24} />
            </div>
            <span>GYM MANAGEMENT</span>
          </div>

          <div className="login-heading signup-heading">
            <span className="login-welcome">GET STARTED</span>
            <h2>Create your account</h2>
            <p>
              Register as a gym owner to set up your workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="signup-fields-grid">

              <div className="login-field signup-full-width">
                <label htmlFor="signup-full-name">
                  Owner Full Name
                </label>

                <div className="login-input-wrap">
                  <UserRound size={18} />
                  <input
                    id="signup-full-name"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    value={values.fullName}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                </div>

                {errors.fullName && (
                  <span className="signup-field-error">
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div className="login-field signup-full-width">
                <label htmlFor="signup-email">
                  Email Address
                </label>

                <div className="login-input-wrap">
                  <Mail size={18} />
                  <input
                    id="signup-email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    value={values.email}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.email)}
                  />
                </div>

                {errors.email && (
                  <span className="signup-field-error">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="login-field signup-full-width">
                <label htmlFor="signup-phone">
                  Phone Number
                </label>

                <div className="login-input-wrap">
                  <Phone size={18} />
                  <input
                    id="signup-phone"
                    name="phone"
                    type="tel"
                    placeholder="+92 300 1234567"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.phone)}
                  />
                </div>

                {errors.phone && (
                  <span className="signup-field-error">
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className="login-field">
                <label htmlFor="signup-password">
                  Password
                </label>

                <div className="login-input-wrap">
                  <LockKeyhole size={18} />
                  <input
                    id="signup-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Minimum 8 characters"
                    autoComplete="new-password"
                    value={values.password}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.password)}
                  />

                  <button
                    type="button"
                    className="login-eye-button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((previous) => !previous)}
                  >
                    {showPassword
                      ? <EyeOff size={18} />
                      : <Eye size={18} />
                    }
                  </button>
                </div>

                {errors.password && (
                  <span className="signup-field-error">
                    {errors.password}
                  </span>
                )}
              </div>

              <div className="login-field">
                <label htmlFor="signup-confirm-password">
                  Confirm Password
                </label>

                <div className="login-input-wrap">
                  <LockKeyhole size={18} />
                  <input
                    id="signup-confirm-password"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Re-enter password"
                    autoComplete="new-password"
                    value={values.confirmPassword}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.confirmPassword)}
                  />

                  <button
                    type="button"
                    className="login-eye-button"
                    aria-label={
                      showConfirmPassword
                        ? 'Hide confirmation password'
                        : 'Show confirmation password'
                    }
                    onClick={() =>
                      setShowConfirmPassword((previous) => !previous)
                    }
                  >
                    {showConfirmPassword
                      ? <EyeOff size={18} />
                      : <Eye size={18} />
                    }
                  </button>
                </div>

                {errors.confirmPassword && (
                  <span className="signup-field-error">
                    {errors.confirmPassword}
                  </span>
                )}
              </div>

            </div>

            <div className="signup-terms">
              <label>
                <input
                  type="checkbox"
                  name="acceptedTerms"
                  checked={values.acceptedTerms}
                  onChange={updateField}
                />
                <span>
                  I agree to the Terms of Service and Privacy Policy.
                </span>
              </label>

              {errors.acceptedTerms && (
                <span className="signup-field-error">
                  {errors.acceptedTerms}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="login-submit signup-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
              <ArrowRight size={18} />
            </button>

            {notice && (
              <p className="login-notice" role="status">
                {notice}
              </p>
            )}
          </form>

          <div className="signup-existing-account">
            <span>Already have an account?</span>
            <Link to="/login">Sign In</Link>
          </div>

          <div className="login-security">
            <LockKeyhole size={15} />
            <span>Your account information stays in your workspace.</span>
          </div>

        </div>
      </section>
    </main>
  );
}

export default SignupPage;
