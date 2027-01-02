import {
  Suspense,
  useEffect,
  useState
} from 'react';

import {
  NavLink,
  useLocation
} from 'react-router-dom';

import AppPageSkeleton from '../components/common/AppPageSkeleton';

import {
  Dumbbell,
  LayoutDashboard,
  Users,
  CalendarDays,
  CreditCard,
  Wallet,
  ChartNoAxesCombined,
  Bell,
  Settings,
  UserRound,
  UsersRound,
  LogOut,
  Menu,
  X,
  Sun,
  Moon
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import { ROUTES } from '../app/routeConfig';

import './AppLayout.css';

const navigationGroups = [
  {
    label: 'OVERVIEW',
    items: [
      {
        label: 'Dashboard',
        path: ROUTES.DASHBOARD,
        icon: LayoutDashboard,
        end: true
      }
    ]
  },
  {
    label: 'GYM MANAGEMENT',
    items: [
      {
        label: 'Members',
        path: ROUTES.MEMBERS,
        icon: Users
      },
      {
        label: 'Memberships',
        path: ROUTES.MEMBERSHIPS,
        icon: CalendarDays
      },
      {
        label: 'Payments',
        path: ROUTES.PAYMENTS,
        icon: CreditCard
      },
      {
        label: 'Expenses',
        path: ROUTES.EXPENSES,
        icon: Wallet
      }
    ]
  },
  {
    label: 'BUSINESS',
    items: [
      {
        label: 'Reports',
        path: ROUTES.REPORTS,
        icon: ChartNoAxesCombined
      },
      {
        label: 'Notifications',
        path: ROUTES.NOTIFICATIONS,
        icon: Bell
      }
    ]
  },
  {
    label: 'ADMINISTRATION',
    items: [
      {
        label: 'Staff',
        path: ROUTES.STAFF,
        icon: UsersRound
      },
      {
        label: 'Settings',
        path: ROUTES.SETTINGS,
        icon: Settings
      },
      {
        label: 'Owner Account',
        path: ROUTES.ACCOUNT,
        icon: UserRound
      }
    ]
  }
];

function getInitials(name) {
  if (!name || typeof name !== 'string') {
    return 'GO';
  }

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase();
}

function AppLayout({ title, children }) {
  const { currentAccount, logout } = useApp();

  const location = useLocation();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Restore the previously selected theme.
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('gym-management-theme-v1') === 'dark'
        ? 'dark'
        : 'light';
    } catch {
      return 'light';
    }
  });

  const gymName =
    currentAccount?.gymProfile?.gymName || 'Your Gym';

  const ownerName =
    currentAccount?.fullName || 'Gym Owner';

  // Save theme preference.
  useEffect(() => {
    try {
      localStorage.setItem('gym-management-theme-v1', theme);
    } catch {
      // Theme continues working for the current session.
    }
  }, [theme]);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  const toggleTheme = () => {
    setTheme((previous) =>
      previous === 'light' ? 'dark' : 'light'
    );
  };

  return (
    <div className="app-shell" data-theme={theme}>

      {/* Sidebar */}

      <aside
        className={`app-sidebar ${
          mobileNavOpen ? 'is-open' : ''
        }`}
        aria-label="Main navigation"
      >

        <div className="app-sidebar-header">

          <div className="app-brand">
            <div className="app-brand-icon">
              <Dumbbell size={22} />
            </div>

            <span>GYM MANAGEMENT</span>
          </div>

          <button
            type="button"
            className="app-sidebar-close"
            aria-label="Close navigation"
            onClick={() => setMobileNavOpen(false)}
          >
            <X size={20} />
          </button>

        </div>

        {/* Gym Workspace */}

        <div className="app-workspace-card">

          <div className="app-workspace-icon">
            {getInitials(gymName)}
          </div>

          <div className="app-workspace-info">
            <span>ACTIVE WORKSPACE</span>

            <strong title={gymName}>
              {gymName}
            </strong>
          </div>

        </div>

        {/* Navigation */}

        <nav className="app-navigation">

          {navigationGroups.map((group) => (
            <div
              className="app-nav-group"
              key={group.label}
            >

              <span className="app-nav-heading">
                {group.label}
              </span>

              <div className="app-nav-items">

                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.end}
                      className={({ isActive }) =>
                        `app-nav-link ${
                          isActive ? 'is-active' : ''
                        }`
                      }
                      onClick={() => setMobileNavOpen(false)}
                    >
                      <Icon size={18} strokeWidth={1.9} />

                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}

              </div>

            </div>
          ))}

        </nav>

        {/* Sidebar Footer */}

        <div className="app-sidebar-footer">

          <div className="app-owner-avatar">
            {getInitials(ownerName)}
          </div>

          <div className="app-owner-info">
            <span>LOGGED IN AS</span>

            <strong title={ownerName}>
              {ownerName}
            </strong>
          </div>

        </div>

      </aside>

      {/* Mobile Sidebar Backdrop */}

      {mobileNavOpen && (
        <button
          type="button"
          className="app-sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      {/* Main Application Area */}

      <div className="app-main">

        {/* Topbar */}

        <header className="app-topbar">

          <div className="app-topbar-left">

            <button
              type="button"
              className="app-mobile-menu"
              aria-label="Open navigation"
              aria-expanded={mobileNavOpen}
              onClick={() =>
                setMobileNavOpen((previous) => !previous)
              }
            >
              <Menu size={21} />
            </button>

            <div className="app-page-title">
              <span>GYM WORKSPACE</span>
              <h1>{title}</h1>
            </div>

          </div>

          <div className="app-topbar-right">

            {/* Theme Toggle */}

            <button
              type="button"
              className="app-theme-toggle"
              onClick={toggleTheme}
              aria-label={
                theme === 'light'
                  ? 'Switch to dark theme'
                  : 'Switch to light theme'
              }
              aria-pressed={theme === 'dark'}
              title={
                theme === 'light'
                  ? 'Switch to dark theme'
                  : 'Switch to light theme'
              }
            >
              {theme === 'light' ? (
                <Sun size={19} />
              ) : (
                <Moon size={19} />
              )}
            </button>

            <div className="app-topbar-owner">

              <div className="app-topbar-avatar">
                {getInitials(ownerName)}
              </div>

              <div className="app-topbar-owner-info">
                <strong>{ownerName}</strong>
                <span>Gym Owner</span>
              </div>

            </div>

            <button
              type="button"
              className="app-logout-button"
              onClick={logout}
              title="Logout"
            >
              <LogOut size={17} />
              <span>Logout</span>
            </button>

          </div>

        </header>

        {/* Page Content */}

        <main className="app-page-content">
          <Suspense fallback={<AppPageSkeleton />}>
            {children}
          </Suspense>
        </main>

      </div>

    </div>
  );
}

export default AppLayout;