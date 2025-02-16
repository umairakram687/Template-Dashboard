/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { lazy, Suspense } from 'react';
import { Outlet, Navigate, useRoutes } from 'react-router-dom';
import Box from '@mui/material/Box';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';
import { varAlpha } from 'src/theme/styles';
import { DashboardLayout } from 'src/layouts/dashboard';
import Authlayout from 'src/layouts/auth/auth-layout';
import Transcations from 'src/pages/dashboard/transcations';
import { UserDetailView } from 'src/sections/user/view/user-detail-view';
import { Authentication } from 'src/hoc/index';
import Reports from 'src/pages/dashboard/reports';

// ----------------------------------------------------------------------
export const HomePage = lazy(() => import('src/pages/dashboard/home'));
export const SignInPage = lazy(() => import('src/pages/auth/sign-in'));
export const Page404 = lazy(() => import('src/pages/dashboard/page-not-found'));
export const UsersPage = lazy(() => import('src/pages/dashboard/user'));
export const TransactionsPage = lazy(() => import('src/pages/dashboard/transcations'));
export const BlockedUsersPage = lazy(() => import('src/pages/dashboard/blocked-user-page'));
export const ReportsPage = lazy(() => import('src/pages/dashboard/reports'));
export const CMSPage = lazy(() => import('src/pages/dashboard/cms'));
export const Security = lazy(() => import('src/pages/dashboard/security'));
export const ForgetPassword = lazy(() => import('src/pages/auth/forget-password'));
export const OTPVerify = lazy(() => import('src/pages/auth/otp'));
export const NewPassword = lazy(() => import('src/pages/auth/new-password'));

// ----------------------------------------------------------------------

const renderFallback = (
  <Box display="flex" alignItems="center" justifyContent="center" flex="1 1 auto">
    <LinearProgress
      sx={{
        width: 1,
        maxWidth: 320,
        bgcolor: (theme) => varAlpha(theme.vars.palette.text.primaryChannel, 0.16),
        [`& .${linearProgressClasses.bar}`]: { bgcolor: 'primary.main' },
      }}
    />
  </Box>
);

export function Router() {
  return useRoutes([
    {
      element: (
        <Authentication>
          <DashboardLayout>
            <Suspense fallback={renderFallback}>
              <Outlet />
            </Suspense>
          </DashboardLayout>
        </Authentication>
      ),
      children: [
        { element: <HomePage />, index: true },
        { path: 'transactions', element: <Transcations />, index: true },
        { path: 'security', element: <Security />, index: true },

        {
          path: 'users',
          children: [
            { element: <UsersPage />, index: true },
            { path: 'user-details/:id', element: <UserDetailView /> },
          ],
        },

        {
          path: 'blocked-users',
          children: [
            { element: <BlockedUsersPage />, index: true },
            { path: 'user-details/:id', element: <UserDetailView /> },
          ],
        },
        {
          path: 'reports',
          children: [
            { element: <Reports />, index: true },
            { path: 'user-details/:id', element: <UserDetailView /> },
          ],
        },
        { path: 'cms', element: <CMSPage /> },
      ],
    },
    {
      element: (
        <Authentication>
          <Authlayout>
            <Suspense fallback={renderFallback}>
              <Outlet />
            </Suspense>
          </Authlayout>
        </Authentication>
      ),
      children: [
        { path: '/sign-in', element: <SignInPage /> },
        { path: '/forget-password', element: <ForgetPassword /> },
        { path: '/new-password', element: <NewPassword /> },
        { path: '/verify-otp', element: <OTPVerify /> },
      ],
    },
    {
      path: '404',
      element: <Page404 />,
    },
    {
      path: '*',
      element: <Navigate to="/404" replace />,
    },
  ]);
}
