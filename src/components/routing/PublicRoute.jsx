
import { Navigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ROUTES } from '../../app/routeConfig';

function PublicRoute({ children }) {
  const { isAuthenticated, isSetupComplete } = useApp();

  if (isAuthenticated) {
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

  return children;
}

export default PublicRoute;
