
import {
  Dumbbell,
  LogOut,
  Users,
  CreditCard,
  CalendarDays,
  Building2
} from 'lucide-react';

import './Dashboard.css';

function Dashboard({ gymData, onLogout }) {
  const gymName = gymData?.gymName || 'Your Gym';
  const ownerName = gymData?.ownerName || 'Gym Owner';
  const currency = gymData?.currency || 'PKR';

  const monthlyFee = Number(gymData?.monthlyFee || 0).toLocaleString();
  const duration = gymData?.duration || '30';

  const details = [
    ['Gym Name', gymName],
    ['Owner Name', ownerName],
    ['Contact Number', gymData?.phone || 'Not provided'],
    ['City', gymData?.city || 'Not provided'],
    ['Gym Address', gymData?.address || 'Not provided'],
    ['Monthly Fee', `${currency} ${monthlyFee}`],
    ['Membership Duration', `${duration} days`],
    ['Timezone', gymData?.timezone || 'Asia/Karachi']
  ];

  return (
    <main className="dashboard-page">
      <header className="dashboard-topbar">
        <div className="dashboard-brand">
          <div className="dashboard-brand-icon">
            <Dumbbell size={21} />
          </div>
          <span>GYM MANAGEMENT</span>
        </div>

        <div className="dashboard-topbar-actions">
          <span className="dashboard-gym-label">
            {gymName}
          </span>

          <button
            type="button"
            className="dashboard-logout"
            onClick={onLogout}
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <section className="dashboard-welcome">
          <div>
            <span className="dashboard-eyebrow">
              WORKSPACE OVERVIEW
            </span>

            <h1>Welcome, {ownerName}</h1>

            <p>
              Your gym workspace is ready. Here's your initial
              configuration at a glance.
            </p>
          </div>

          <div className="dashboard-status">
            <span className="dashboard-status-dot" />
            Setup completed
          </div>
        </section>

        <section className="dashboard-stat-grid">
          <article className="dashboard-stat-card">
            <div className="dashboard-stat-top">
              <span>Total Members</span>
              <div className="dashboard-stat-icon">
                <Users size={21} />
              </div>
            </div>

            <strong>0</strong>
            <small>No members added yet</small>
          </article>

          <article className="dashboard-stat-card">
            <div className="dashboard-stat-top">
              <span>Default Monthly Fee</span>
              <div className="dashboard-stat-icon">
                <CreditCard size={21} />
              </div>
            </div>

            <strong className="dashboard-fee-value">
              {currency} {monthlyFee}
            </strong>
            <small>Your default membership fee</small>
          </article>

          <article className="dashboard-stat-card">
            <div className="dashboard-stat-top">
              <span>Membership Duration</span>
              <div className="dashboard-stat-icon">
                <CalendarDays size={21} />
              </div>
            </div>

            <strong>{duration}</strong>
            <small>Days per membership cycle</small>
          </article>
        </section>

        <section className="dashboard-details-card">
          <div className="dashboard-details-heading">
            <div className="dashboard-details-icon">
              <Building2 size={20} />
            </div>

            <div>
              <h2>Gym Configuration</h2>
              <p>Your saved gym information and preferences.</p>
            </div>
          </div>

          <div className="dashboard-details-grid">
            {details.map(([label, value]) => (
              <div className="dashboard-detail-item" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </section>

        <div className="dashboard-empty-state">
          <Dumbbell size={19} />
          <p>
            Your workspace is ready. Member management and
            fee collection will be added in the next development phases.
          </p>
        </div>
      </div>
    </main>
  );
}

export default Dashboard;
