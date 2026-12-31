
import { Navigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ROUTES } from '../../app/routeConfig';

function ProtectedRoute({
  children,
  setupStatus = 'any'
}) {
  const { isAuthenticated, isSetupComplete } = useApp();

  if (!isAuthenticated) {
    return (
      <Navigate to={ROUTES.LOGIN} replace />
    );
  }

  if (
    setupStatus === 'incomplete' &&
    isSetupComplete
  ) {
    return (
      <Navigate to={ROUTES.DASHBOARD} replace />
    );
  }

  if (
    setupStatus === 'complete' &&
    !isSetupComplete
  ) {
    return (
      <Navigate to={ROUTES.SETUP} replace />
    );
  }

  return children;
}

export default ProtectedRoute;

