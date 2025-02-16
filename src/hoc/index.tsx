/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'src/routes/hooks';
import { useLocation } from 'react-router-dom';
import { privateRoutes, publicRoutes } from 'src/constants';

export const Authentication = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const location = useLocation();
  const { getAuthUser, getValidUser } = useSelector((state: any) => state.authUser);

  const authenticationToken = getAuthUser;

  useEffect(() => {

    if (getValidUser && !authenticationToken && privateRoutes.includes(location.pathname)) {
      router.replace('/sign-in');
    }
    if (getValidUser && authenticationToken && publicRoutes.includes(location.pathname)) {
      router.replace('/');
    }
    if (!getValidUser) {
      router.replace('/sign-in');
    }
  }, [getValidUser, authenticationToken, location.pathname, router]);

  return <>{children}</>;
};
