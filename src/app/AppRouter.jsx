import {
  Link,
  Navigate,
  Route,
  Routes,
  useNavigate
} from 'react-router-dom';

import { lazy } from 'react';

import { useApp } from '../context/AppContext';
import { ROUTES } from './routeConfig';

import PublicRoute from '../components/routing/PublicRoute';
import ProtectedRoute from '../components/routing/ProtectedRoute';


import AppLayout from '../layouts/AppLayout';

import LoginPage from '../pages/auth/LoginPage';
import SignupPage from '../pages/auth/SignupPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import QuickSetup from '../pages/setup/QuickSetup';
import MembersPage from '../pages/members/MembersPage';
import AddMemberPage from '../pages/members/AddMemberPage';
const ComingSoonPage = lazy(
  () => import('../components/common/ComingSoonPage')
);

const Dashboard = lazy(
  () => import('../pages/dashboard/Dashboard')
);

function HomeRedirect() {
  const { isAuthenticated, isSetupComplete } = useApp();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return (
    <Navigate
      to={
        isSetupComplete
          ? ROUTES.DASHBOARD
          : ROUTES.SETUP
      }
      replace
    />
  );
}


function SignupRoutePage() {
  const { registerAccount } = useApp();

  return (
    <PublicRoute>
      <SignupPage onRegister={registerAccount} />
    </PublicRoute>
  );
}


function LoginRoutePage() {
  const { login } = useApp();

  return (
    <PublicRoute>
      <LoginPage onLogin={login} />
    </PublicRoute>
  );
}


function ForgotPasswordRoutePage() {
  return (
    <PublicRoute>
      <ForgotPasswordPage />
    </PublicRoute>
  );
}


function SetupRoutePage() {
  const {
    currentAccount,
    completeSetup
  } = useApp();

  const navigate = useNavigate();

  const handleComplete = (values) => {
    const result = completeSetup(values);

    if (!result.ok) {
      return result;
    }

    navigate(ROUTES.DASHBOARD, { replace: true });

    return result;
  };

  return (
    <ProtectedRoute setupStatus="incomplete">
      <QuickSetup
        ownerDetails={{
          fullName: currentAccount?.fullName || '',
          phone: currentAccount?.phone || ''
        }}
        onComplete={handleComplete}
      />
    </ProtectedRoute>
  );
}


function DashboardRoutePage() {
  const { currentAccount } = useApp();

  return (
    <ProtectedRoute setupStatus="complete">
      <AppLayout title="Dashboard">
        <Dashboard
          gymData={currentAccount?.gymProfile}
        />
      </AppLayout>
    </ProtectedRoute>
  );
}

function MembersRoutePage() {
  const { currentAccount } = useApp();

  return (
    <ProtectedRoute setupStatus="complete">
      <AppLayout title="Members">
        <MembersPage
          members={currentAccount?.members || []}
          gymProfile={currentAccount?.gymProfile || {}}
        />
      </AppLayout>
    </ProtectedRoute>
  );
}


function AddMemberRoutePage() {
  const {
    currentAccount,
    addMember
  } = useApp();

  return (
    <ProtectedRoute setupStatus="complete">
      <AppLayout title="Add Member">
        <AddMemberPage
          gymProfile={currentAccount?.gymProfile || {}}
          onAddMember={addMember}
        />
      </AppLayout>
    </ProtectedRoute>
  );
}

function ProtectedModule({ title, description }) {
  return (
    <ProtectedRoute setupStatus="complete">
      <AppLayout title={title}>
        <ComingSoonPage
          title={title}
          description={description}
        />
      </AppLayout>
    </ProtectedRoute>
  );
}


function NotFoundPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        textAlign: 'center',
        background: 'var(--color-background)'
      }}
    >
      <div>
        <h1>Page not found</h1>

        <p style={{ margin: '12px 0 20px' }}>
          The page you are looking for does not exist.
        </p>

        <Link to={ROUTES.HOME}>
          Back to Home
        </Link>
      </div>
    </main>
  );
}


function AppRouter() {
  return (
    <Routes>

      <Route
        path={ROUTES.HOME}
        element={<HomeRedirect />}
      />

      <Route
        path={ROUTES.SIGNUP}
        element={<SignupRoutePage />}
      />

      <Route
        path={ROUTES.LOGIN}
        element={<LoginRoutePage />}
      />

      <Route
        path={ROUTES.FORGOT_PASSWORD}
        element={<ForgotPasswordRoutePage />}
      />

      <Route
        path={ROUTES.SETUP}
        element={<SetupRoutePage />}
      />

      <Route
        path={ROUTES.DASHBOARD}
        element={<DashboardRoutePage />}
      />

      <Route
        path={ROUTES.MEMBERS}
        element={<MembersRoutePage />}
      />

      <Route
        path={ROUTES.MEMBER_CREATE}
        element={<AddMemberRoutePage />}
      />

      <Route
        path={ROUTES.MEMBER_DETAILS}
        element={
          <ProtectedModule
            title="Member Details"
            description="Member profile and membership details will be implemented in the Members phase."
          />
        }
      />

      <Route
        path={ROUTES.MEMBER_EDIT}
        element={
          <ProtectedModule
            title="Edit Member"
            description="Member profile editing will be implemented in the Members phase."
          />
        }
      />

      <Route
        path={ROUTES.MEMBERSHIPS}
        element={
          <ProtectedModule
            title="Memberships"
            description="Membership plans, durations, fees and status management will be implemented here."
          />
        }
      />

      <Route
        path={ROUTES.PAYMENTS}
        element={
          <ProtectedModule
            title="Payments"
            description="Payment history, collected fees and pending dues will be implemented here."
          />
        }
      />

      <Route
        path={ROUTES.PAYMENT_COLLECT}
        element={
          <ProtectedModule
            title="Collect Fee"
            description="The fee collection workflow will be implemented in the Payments phase."
          />
        }
      />

      <Route
        path={ROUTES.EXPENSES}
        element={
          <ProtectedModule
            title="Expenses"
            description="Expense categories, expense entry and history will be implemented here."
          />
        }
      />

      <Route
        path={ROUTES.REPORTS}
        element={
          <ProtectedModule
            title="Reports"
            description="Collection, expense and membership reports will be implemented here."
          />
        }
      />

      <Route
        path={ROUTES.NOTIFICATIONS}
        element={
          <ProtectedModule
            title="Notifications"
            description="Fee due and membership expiry reminders will be implemented here."
          />
        }
      />

      <Route
        path={ROUTES.SETTINGS}
        element={
          <ProtectedModule
            title="Settings"
            description="Gym profile, fee defaults, preferences and reminder settings will be implemented here."
          />
        }
      />

      <Route
        path={ROUTES.ACCOUNT}
        element={
          <ProtectedModule
            title="Owner Account"
            description="Owner profile and account preferences will be implemented here."
          />
        }
      />

      <Route
        path={ROUTES.STAFF}
        element={
          <ProtectedModule
            title="Staff Management"
            description="Staff accounts, roles and permissions will be planned and implemented here."
          />
        }
      />

      <Route
        path="*"
        element={<NotFoundPage />}
      />

    </Routes>
  );
}

export default AppRouter;