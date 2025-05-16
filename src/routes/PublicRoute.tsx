import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../features/auth/store';

const PublicRoute = () => {
  const { isAuthenticated } = useAuthStore();

  return !isAuthenticated ? <Outlet /> : <Navigate to="/dashboard" replace />;
};

export default PublicRoute;