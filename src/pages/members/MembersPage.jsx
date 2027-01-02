import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import {
  Users,
  UserPlus,
  Search,
  CalendarDays,
  Phone,
  ArrowUpRight,
  UserRound,
  Clock3,
  CircleCheck,
  CircleX,
  PauseCircle,
  X
} from 'lucide-react';

import { ROUTES } from '../../app/routeConfig';

import './MembersPage.css';


const FILTERS = [
  { value: 'all', label: 'All Members' },
  { value: 'active', label: 'Active' },
  { value: 'expiring', label: 'Expiring Soon' },
  { value: 'expired', label: 'Expired' },
  { value: 'paused', label: 'Paused' }
];


function getTodayString() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}


function getMemberStatus(member, reminderDays = 3) {
  const membership = member.membership || {};

  if (membership.status === 'paused') {
    return 'paused';
  }

  if (!membership.endDate) {
    return 'active';
  }

  const today = getTodayString();

  const toUtc = (dateString) => {
    const [year, month, day] = dateString.split('-').map(Number);

    return Date.UTC(year, month - 1, day);
  };

  const daysRemaining = Math.round(
    (toUtc(membership.endDate) - toUtc(today)) /
    (24 * 60 * 60 * 1000)
  );

  if (daysRemaining < 0) {
    return 'expired';
  }

  const reminder = Math.max(0, Number(reminderDays));

  if (
    daysRemaining === 0 ||
    (reminder > 0 && daysRemaining <= reminder)
  ) {
    return 'expiring';
  }

  return 'active';
}


function formatDate(dateString) {
  if (!dateString) return 'Not set';

  const [year, month, day] = dateString.split('-').map(Number);

  const date = new Date(year, month - 1, day);

  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}


function formatMoney(amount, currency) {
  const value = Number(amount || 0).toLocaleString();

  return `${currency || 'PKR'} ${value}`;
}


function StatusBadge({ status }) {
  const statusConfig = {
    active: {
      label: 'Active',
      icon: CircleCheck
    },
    expiring: {
      label: 'Expiring Soon',
      icon: Clock3
    },
    expired: {
      label: 'Expired',
      icon: CircleX
    },
    paused: {
      label: 'Paused',
      icon: PauseCircle
    }
  };

  const config = statusConfig[status] || statusConfig.active;
  const Icon = config.icon;

  return (
    <span className={`members-status members-status-${status}`}>
      <Icon size={13} />
      {config.label}
    </span>
  );
}


function MembersPage({ members = [], gymProfile = {} }) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const location = useLocation();

  const reminderDays = gymProfile?.reminderDays ?? 3;

  const currency = gymProfile?.currency || 'PKR';

  const memberList = Array.isArray(members) ? members : [];

  const membersWithStatus = useMemo(() => {
    return memberList.map((member) => ({
      ...member,
      calculatedStatus: getMemberStatus(member, reminderDays)
    }));
  }, [memberList, reminderDays]);

  const summary = useMemo(() => ({
    total: membersWithStatus.length,

    active: membersWithStatus.filter(
      (member) => member.calculatedStatus === 'active'
    ).length,

    expiring: membersWithStatus.filter(
      (member) => member.calculatedStatus === 'expiring'
    ).length,

    expired: membersWithStatus.filter(
      (member) => member.calculatedStatus === 'expired'
    ).length,

    paused: membersWithStatus.filter(
      (member) => member.calculatedStatus === 'paused'
    ).length

  }), [membersWithStatus]);

  const filteredMembers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return membersWithStatus.filter((member) => {
      const matchesSearch =
        !query ||
        member.fullName?.toLowerCase().includes(query) ||
        member.phone?.toLowerCase().includes(query) ||
        member.memberCode?.toLowerCase().includes(query) ||
        member.email?.toLowerCase().includes(query);

      const matchesFilter =
        activeFilter === 'all' ||
        member.calculatedStatus === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [membersWithStatus, search, activeFilter]);


  return (
    <div className="members-page">

      {/* Page Heading */}

      <section className="members-page-heading">

        <div>
          <span className="members-eyebrow">
            GYM MANAGEMENT
          </span>

          <h2>Members</h2>

          <p>
            Manage member records, membership details and account status.
          </p>
        </div>

        <Link
          to={ROUTES.MEMBER_CREATE}
          className="members-primary-button"
        >
          <UserPlus size={17} />
          Add Member
        </Link>

      </section>


      {/* Success Message */}

      {location.state?.successMessage && (
        <div className="members-success-message" role="status">
          <CircleCheck size={17} />

          <span>{location.state.successMessage}</span>

          <button
            type="button"
            onClick={() => window.history.replaceState({}, '')}
            aria-label="Dismiss message"
          >
            <X size={16} />
          </button>
        </div>
      )}


      {/* Summary Cards */}

      <section className="members-summary-grid">

        <article className="members-summary-card">

          <div className="members-summary-top">
            <span>Total Members</span>

            <div className="members-summary-icon">
              <Users size={20} />
            </div>
          </div>

          <strong>{summary.total}</strong>

          <small>Registered gym members</small>

        </article>


        <article className="members-summary-card">

          <div className="members-summary-top">
            <span>Active</span>

            <div className="members-summary-icon members-icon-active">
              <CircleCheck size={20} />
            </div>
          </div>

          <strong>{summary.active}</strong>

          <small>Currently active memberships</small>

        </article>


        <article className="members-summary-card">

          <div className="members-summary-top">
            <span>Expiring Soon</span>

            <div className="members-summary-icon members-icon-expiring">
              <Clock3 size={20} />
            </div>
          </div>

          <strong>{summary.expiring}</strong>

          <small>Memberships near expiry</small>

        </article>


        <article className="members-summary-card">

          <div className="members-summary-top">
            <span>Expired</span>

            <div className="members-summary-icon members-icon-expired">
              <CircleX size={20} />
            </div>
          </div>

          <strong>{summary.expired}</strong>

          <small>Memberships that have expired</small>

        </article>

      </section>


      {/* Members Directory */}

      <section className="members-directory-card">

        <div className="members-directory-heading">

          <div>
            <h3>All Members</h3>

            <p>
              {filteredMembers.length} of {summary.total} members
            </p>
          </div>

        </div>


        {/* Search and Filter */}

        <div className="members-toolbar">

          <div className="members-search">

            <Search size={18} />

            <input
              type="search"
              placeholder="Search name, phone or member ID..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}

          </div>

          <div className="members-filter">

            <label htmlFor="member-status-filter">
              Status
            </label>

            <select
              id="member-status-filter"
              value={activeFilter}
              onChange={(event) => setActiveFilter(event.target.value)}
            >
              {FILTERS.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>

          </div>

        </div>


        {/* Desktop Table */}

        {filteredMembers.length > 0 ? (

          <div className="members-table-wrapper">

            <table className="members-table">

              <thead>
                <tr>
                  <th>Member</th>
                  <th>Member ID</th>
                  <th>Contact</th>
                  <th>Membership End</th>
                  <th>Monthly Fee</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>


              <tbody>

                {filteredMembers.map((member) => (

                  <tr key={member.id}>

                    <td>
                      <div className="members-person-cell">

                        <div className="members-person-avatar">
                          {member.fullName?.charAt(0)?.toUpperCase() || 'M'}
                        </div>

                        <div className="members-person-info">
                          <strong>{member.fullName}</strong>

                          <small>
                            {member.email || 'Email not provided'}
                          </small>
                        </div>

                      </div>
                    </td>


                    <td>
                      <span className="members-code">
                        {member.memberCode}
                      </span>
                    </td>


                    <td>
                      <div className="members-contact">
                        <Phone size={14} />
                        {member.phone}
                      </div>
                    </td>


                    <td>
                      <div className="members-date-cell">
                        <CalendarDays size={14} />
                        {formatDate(member.membership?.endDate)}
                      </div>
                    </td>


                    <td>
                      <strong className="members-fee">
                        {formatMoney(
                          member.membership?.feeAmount,
                          member.membership?.currency || currency
                        )}
                      </strong>
                    </td>


                    <td>
                      <StatusBadge status={member.calculatedStatus} />
                    </td>


                    <td>
                      <Link
                        to={`/members/${member.id}`}
                        className="members-view-link"
                        aria-label={`View ${member.fullName}`}
                      >
                        <ArrowUpRight size={17} />
                      </Link>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        ) : (

          <div className="members-empty-state">

            <div className="members-empty-icon">
              {search || activeFilter !== 'all' ? (
                <Search size={27} />
              ) : (
                <UserRound size={27} />
              )}
            </div>

            <h3>
              {search || activeFilter !== 'all'
                ? 'No matching members'
                : 'No members added yet'}
            </h3>

            <p>
              {search || activeFilter !== 'all'
                ? 'Try changing your search or membership status filter.'
                : 'Start building your member directory by registering your first gym member.'}
            </p>

            {search || activeFilter !== 'all' ? (

              <button
                type="button"
                className="members-secondary-button"
                onClick={() => {
                  setSearch('');
                  setActiveFilter('all');
                }}
              >
                Clear filters
              </button>

            ) : (

              <Link
                to={ROUTES.MEMBER_CREATE}
                className="members-primary-button"
              >
                <UserPlus size={17} />
                Register First Member
              </Link>

            )}

          </div>

        )}

      </section>

    </div>
  );
}

export default MembersPage;