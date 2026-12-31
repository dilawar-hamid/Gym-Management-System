import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Dumbbell,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  Users,
  CreditCard,
  TrendingUp,
  ArrowRight
} from 'lucide-react';

import './LoginPage.css';

function LoginPage({ onLogin })  {
const [showPassword, setShowPassword] = useState(false);
const [rememberMe, setRememberMe] = useState(true);
const [notice, setNotice] = useState('');
const [identifier, setIdentifier] = useState('');
const [password, setPassword] = useState('');
const [isSubmitting, setIsSubmitting] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();
  setNotice('');

  if (!identifier.trim() || !password) {
    setNotice('Please enter your email/phone and password.');
    return;
  }

  setIsSubmitting(true);

  try {
    const result = await onLogin?.({
      identifier,
      password,
      rememberMe
    });

    if (result?.ok === false) {
      setNotice(result.message || 'Unable to sign in.');
    }
  } catch (error) {
    setNotice(error.message || 'Unable to sign in. Please try again.');
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <main className="login-layout">

      {/* LEFT PROMOTIONAL PANEL */}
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
            SMART GYM MANAGEMENT
          </span>

          <h1>
            Manage Better.
            <br />
            Grow <span>Stronger.</span>
          </h1>

          <p>
            Everything you need to manage your gym,
            members and fee collections in one place.
          </p>

          <div className="login-features">

            <div className="login-feature">
              <span className="login-feature-icon">
                <Users size={21} />
              </span>
              <span>
                <strong>Manage Members</strong>
                <small>Keep every member organized</small>
              </span>
            </div>

            <div className="login-feature">
              <span className="login-feature-icon">
                <CreditCard size={21} />
              </span>
              <span>
                <strong>Collect Payments</strong>
                <small>Stay on top of every fee</small>
              </span>
            </div>

            <div className="login-feature">
              <span className="login-feature-icon">
                <TrendingUp size={21} />
              </span>
              <span>
                <strong>Track Performance</strong>
                <small>Understand your gym better</small>
              </span>
            </div>

          </div>
        </div>

        <div className="login-visual-footer">
          Simple management. Better control.
        </div>

      </section>

      {/* RIGHT LOGIN PANEL */}
      <section className="login-form-panel">

        <div className="login-form-container">

          <div className="login-mobile-brand">
            <div className="login-brand-icon">
              <Dumbbell size={24} />
            </div>
            <span>GYM MANAGEMENT</span>
          </div>

          <div className="login-heading">
            <span className="login-welcome">
              WELCOME BACK!
            </span>
            <h2>Sign in to your account</h2>
            <p>
              Enter your details to access your gym workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="login-field">
              <label htmlFor="identifier">
                Email or Phone
              </label>

              <div className="login-input-wrap">
                <Mail size={19} />
                <input
  id="identifier"
  type="text"
  placeholder="Enter email or phone number"
  autoComplete="username"
  value={identifier}
  onChange={(e) => setIdentifier(e.target.value)}
  required
/>
              </div>
            </div>

            <div className="login-field">
              <div className="login-password-heading">
                <label htmlFor="password">
                  Password
                </label>
                <Link
  to="/forgot-password"
  className="login-text-button"
>
  Forgot Password?
</Link>
              </div>

              <div className="login-input-wrap">
                <LockKeyhole size={19} />
                <input
  id="password"
  type={showPassword ? 'text' : 'password'}
  placeholder="Enter your password"
  autoComplete="current-password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required
/>

                <button
                  type="button"
                  className="login-eye-button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />
                  }
                </button>
              </div>
            </div>

            <label className="login-remember">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>

            <button
  type="submit"
  className="login-submit"
  disabled={isSubmitting}
>
  {isSubmitting ? 'Signing In...' : 'Sign In'}
  <ArrowRight size={18} />
</button>

            <Link
  to="/signup"
  className="login-demo-button"
>
  Create a New Gym Account
</Link>

            {notice && (
              <p className="login-notice" role="status">
                {notice}
              </p>
            )}

          </form>

          <div className="login-security">
            <LockKeyhole size={15} />
            <span>Secure access to your gym workspace</span>
          </div>

        </div>

      </section>

    </main>
  );
}

export default LoginPage;
