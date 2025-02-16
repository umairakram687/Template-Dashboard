/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import type { BoxProps } from '@mui/material/Box';
import type { ContainerProps } from '@mui/material/Container';

import Box from '@mui/material/Box';
import { layoutClasses } from 'src/layouts/classes';

// ----------------------------------------------------------------------

export function Main({ children, sx, ...other }: BoxProps) {
  return (
    <Box
      component="main"
      className={layoutClasses.main}
      sx={{
        display: 'flex',
        flex: '1 1 auto',
        flexDirection: 'column',
        ...sx,
      }}
      {...other}
    >
      {children}
    </Box>
  );
}


type DashboardContentProps = ContainerProps & {
  disablePadding?: boolean;
};

export function DashboardContent({ sx, children, disablePadding }: DashboardContentProps) {
  return (
    <Box
      className={layoutClasses.content}
      sx={{
        display: 'flex',
        flex: '1 1 auto',
        flexDirection: 'column',
        pt: 'var(--layout-dashboard-content-pt)',
        pb: 'var(--layout-dashboard-content-pb)',
        px: 'var(--layout-dashboard-content-px)',
        ...(disablePadding && {
          p: {
            xs: 0,
            sm: 0,
            md: 0,
            lg: 0,
            xl: 0,
          },
        }),
        ...sx,
      }}
    >
      {children}
      <Box
        sx={{
          position: 'fixed',

          bottom: 0,
          right: 0,
          zIndex: -1,
        }}
      >
        <img src="/assets/images/s-vector.svg" alt="s-vector" />
      </Box>
    </Box>
  );
}
