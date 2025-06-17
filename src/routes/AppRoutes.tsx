import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import PrivateRoute from './PrivateRoute';
import PublicRoute from './PublicRoute';
import NotFoundPage from '../pages/NotFoundPage';
import MainLayout from '@/layouts/MainLayout';
import ActiveServicesListPage from '@/pages/activeServices/ActiveServicesListPage';
import CompletedServicesListPage from '@/pages/completedServices/CompletedServicesListPage';

// Lazy-loaded pages
const LoginPage = lazy(() => import('../pages/auth/LoginPage'));
const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage'));

const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      // {
      //   element: <AuthLayout />,
      //   children: [
      //     {
      //       path: '/login',
      //       element: (
      //         <Suspense fallback={<div>Loading...</div>}>
      //           <LoginPage />
      //         </Suspense>
      //       ),
      //     },
      //   ],
      // },
      {
        path: '/',
        element: <Navigate to="/login" replace />,
      },
      {
        path: '/login',
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <LoginPage />
          </Suspense>
        )
      }
    ],
  },
  {
    element: <PrivateRoute />,
    children: [
      // {
      //   path: '/dashboard',
      //   element: <Suspense fallback={<div>Loading...</div>}><DashboardPage /></Suspense>,
      // }
      {
        element: <MainLayout />,
        children: [
          {
            path: '/dashboard',
            element: (
              <Suspense fallback={<div>Loading...</div>}>
                <DashboardPage />
              </Suspense>
            ),
          },
          {
            path: '/active-services',
            element: (
              <Suspense fallback={<div>Loading...</div>}>
                <ActiveServicesListPage />
              </Suspense>
            ),
          },
          {
            path: '/completed-services',
            element: (
              <Suspense fallback={<div>Loading...</div>}>
                <CompletedServicesListPage />
              </Suspense>
            ),
          },
          {
            path: '/prueba',
            element: (
              <div>
                Buenas
              </div>
            )
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);

const AppRoutes = () => <RouterProvider router={router} />;

export default AppRoutes;