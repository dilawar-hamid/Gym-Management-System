
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Dumbbell,
  Mail,
  ArrowRight,
  ArrowLeft,
  LockKeyhole,
  CheckCircle2,
  Users,
  CreditCard,
  TrendingUp
} from 'lucide-react';

import './LoginPage.css';
import './ForgotPasswordPage.css';

function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const normalizedEmail = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setNotice('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
    setNotice(
      'Your email has been accepted for this demo. Actual password recovery will be enabled with backend integration.'
    );
  };

  return (
    <main className="login-layout forgot-layout">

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
            ACCOUNT SUPPORT
          </span>

          <h1>
            Stay in
            <br />
            <span>Control.</span>
          </h1>

          <p>
            Your gym workspace is important. Keep your account
            access organized and secure.
          </p>

          <div className="login-features">
            <div className="login-feature">
              <span className="login-feature-icon">
                <Users size={21} />
              </span>
              <span>
                <strong>Owner Account</strong>
                <small>Your workspace identity</small>
              </span>
            </div>

            <div className="login-feature">
              <span className="login-feature-icon">
                <CreditCard size={21} />
              </span>
              <span>
                <strong>Gym Information</strong>
                <small>Your configuration stays organized</small>
              </span>
            </div>

            <div className="login-feature">
              <span className="login-feature-icon">
                <TrendingUp size={21} />
              </span>
              <span>
                <strong>Workspace Access</strong>
                <small>Manage your gym in one place</small>
              </span>
            </div>
          </div>
        </div>

        <div className="login-visual-footer">
          Simple management. Better control.
        </div>
      </section>

      <section className="login-form-panel forgot-form-panel">
        <div className="login-form-container forgot-form-container">

          <div className="login-mobile-brand">
            <div className="login-brand-icon">
              <Dumbbell size={24} />
            </div>
            <span>GYM MANAGEMENT</span>
          </div>

          <div className="forgot-icon">
            {submitted
              ? <CheckCircle2 size={27} />
              : <LockKeyhole size={27} />
            }
          </div>

          <div className="login-heading forgot-heading">
            <span className="login-welcome">
              ACCOUNT RECOVERY
            </span>

            <h2>
              {submitted
                ? 'Request received'
                : 'Forgot your password?'
              }
            </h2>

            <p>
              {submitted
                ? 'Your request has been recorded in this frontend preview.'
                : 'Enter the email address associated with your owner account.'
              }
            </p>
          </div>

          {!submitted && (
            <form onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="recovery-email">
                  Email Address
                </label>

                <div className="login-input-wrap">
                  <Mail size={19} />

                  <input
                    id="recovery-email"
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setNotice('');
                    }}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="login-submit">
                Continue
                <ArrowRight size={18} />
              </button>
            </form>
          )}

          {notice && (
            <p className="login-notice" role="status">
              {notice}
            </p>
          )}

          {submitted && (
            <div className="forgot-demo-note">
              No email has been sent. Password reset functionality
              requires the future backend service.
            </div>
          )}

          <Link
            to="/login"
            className="forgot-back-link"
          >
            <ArrowLeft size={16} />
            Back to Sign In
          </Link>

          <div className="login-security">
            <LockKeyhole size={15} />
            <span>Secure access to your gym workspace</span>
          </div>

        </div>
      </section>

    </main>
  );
}

export default ForgotPasswordPage;
