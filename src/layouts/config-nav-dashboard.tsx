import React from 'react';
import { SvgColor } from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name: string) => (
  <SvgColor
    width="100%"
    height="100%"
    src={`/assets/icons/navbar/${name}.svg`}
    sx={{
      ':active': {
        color: 'common.white',
      },
    }}
  />
);

export const navData = [
  {
    title: 'Dashboard',
    path: '/',
    icon: icon('ic-home'),
  },
  {
    title: 'Users',
    path: '/users',
    icon: icon('ic-users'),
  },
  {
    title: 'Transactions',
    path: '/transactions',
    icon: icon('ic-money'),
  },
  {
    title: 'Report',
    path: '/reports',
    icon: icon('ic-report'),
  },
  {
    title: 'Blocked Users',
    path: '/blocked-users',
    icon: icon('ic-block'),
  },
  {
    title: 'CMS',
    path: '/cms',
    icon: icon('ic-setting'),
  },
];
