
import { useState } from 'react';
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

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [notice, setNotice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotice('Authentication will be connected in the backend phase.');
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
                  required
                />
              </div>
            </div>

            <div className="login-field">
              <div className="login-password-heading">
                <label htmlFor="password">
                  Password
                </label>
                <button
                  type="button"
                  className="login-text-button"
                  onClick={() =>
                    setNotice('Password recovery will be added in the next phase.')
                  }
                >
                  Forgot Password?
                </button>
              </div>

              <div className="login-input-wrap">
                <LockKeyhole size={19} />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete="current-password"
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

            <button type="submit" className="login-submit">
              Sign In
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              className="login-demo-button"
              onClick={() =>
                setNotice('Demo account will be enabled when sample data is integrated.')
              }
            >
              Try Demo Account
            </button>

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
