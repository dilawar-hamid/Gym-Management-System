import {
  Dumbbell,
  Users,
  CreditCard,
  CalendarDays,
  Building2
} from 'lucide-react';

import './Dashboard.css';


function Dashboard({ gymData }) {
  const gymName = gymData?.gymName || 'Your Gym';
  const ownerName = gymData?.ownerName || 'Gym Owner';
  const currency = gymData?.currency || 'PKR';

  const monthlyFee = Number(
    gymData?.monthlyFee || 0
  ).toLocaleString();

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
    <div className="dashboard-page">

      <div className="dashboard-content">

        {/* Welcome Section */}

        <section className="dashboard-welcome">

          <div>
            <span className="dashboard-eyebrow">
              WORKSPACE OVERVIEW
            </span>

            <h2>Welcome, {ownerName}</h2>

            <p>
              Here's an overview of your gym workspace.
              Manage your daily operations from one place.
            </p>
          </div>

          <div className="dashboard-status">
            <span className="dashboard-status-dot" />
            Setup completed
          </div>

        </section>


        {/* Overview Cards */}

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


        {/* Gym Configuration */}

        <section className="dashboard-details-card">

          <div className="dashboard-details-heading">

            <div className="dashboard-details-icon">
              <Building2 size={20} />
            </div>

            <div>
              <h3>Gym Configuration</h3>

              <p>
                Your saved gym information and preferences.
              </p>
            </div>

          </div>


          <div className="dashboard-details-grid">

            {details.map(([label, value]) => (
              <div
                className="dashboard-detail-item"
                key={label}
              >
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}

          </div>

        </section>


        {/* Empty State */}

        <div className="dashboard-empty-state">

          <Dumbbell size={19} />

          <p>
            Your workspace is ready. Member management
            and fee collection will be available in their
            upcoming development phases.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;