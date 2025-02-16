/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import { useState } from 'react';

import { useTheme } from '@mui/material/styles';

import { Main } from './main';
import { layoutClasses } from '../classes';
import { NavMobile, NavDesktop } from './nav';
import { navData } from '../config-nav-dashboard';
import { MenuButton } from '../components/menu-button';
import { LayoutSection } from '../core/layout-section';
import { HeaderSection } from '../core/header-section';
import { Box } from '@mui/material';
import { AccountPopover } from '../components/account-popover';
import { SvgColor } from 'src/components/svg-color';

// ----------------------------------------------------------------------

export type DashboardLayoutProps = {
  sx?: SxProps<Theme>;
  children: React.ReactNode;
  header?: {
    sx?: SxProps<Theme>;
  };
};

export function DashboardLayout({ sx, children, header }: DashboardLayoutProps) {
  const theme = useTheme();

  const [navOpen, setNavOpen] = useState(false);

  const layoutQuery: Breakpoint = 'lg';
  const iconHeader = (name: string, color: string) => (
    <SvgColor
      component="img"
      width="22px"
      height="22px"
      src={`/assets/icons/navbar/${name}.svg`}
      sx={{
        ':active': {
          color: 'common.white',
        },
        color: `${color}`,
      }}
    />
  );

  return (
    <LayoutSection
      // Header
      headerSection={
        <HeaderSection
          layoutQuery={layoutQuery}
          slotProps={{
            container: {
              maxWidth: false,
              sx: {
               
                px: { [layoutQuery]: 5 },
                boxShadow: '0 0 4px 0 rgba(0, 0, 0, 5%), 0 2px 4px 0 rgba(0, 0, 0, 5%)',
              },
            },
          }}
          sx={{
            ...header?.sx,
            [theme.breakpoints.up('lg')]: { display: 'none' },
          }}
          slots={{
            leftArea: (
              <>
                <Box display="flex" justifyContent="space-between" width="100%">
                  <MenuButton
                  
                    onClick={() => setNavOpen(true)}
                    sx={{
                      ml: {md:-2, sm:-1, xs:-1},
                      [theme.breakpoints.up(layoutQuery)]: { display: 'none' },
                    }}
                  />
                  <NavMobile data={navData} open={navOpen} onClose={() => setNavOpen(false)} />

                  <Box gap={1} display={{ lg: 'none', md: 'flex' }} alignItems="center">
                    {/* <NotificationsPopover  /> */}
                    <AccountPopover
                      data={[
                        {
                          label: 'Home',
                          href: '/',
                          icon: iconHeader('ic-home', 'common.black'),
                        },
                        {
                          label: 'Security',
                          href: '/security',
                          icon: iconHeader('ic-security', 'common.black'),
                        },
                        {
                          label: 'Logout',
                          href: '#',
                          icon: iconHeader('ic-logout', 'primary.main'),
                        },
                      ]}
                    />
                  </Box>
                </Box>
              </>
            ),
          }}
        />
      }
      // Sidebar
      sidebarSection={<NavDesktop data={navData} layoutQuery={layoutQuery} />}
      // Footer
      footerSection={null}
      // Styles
      cssVars={{
        '--layout-nav-vertical-width': '270px',
        'A--layout-dashboard-content-pt': theme.spacing(1),
        '--layout-dashboard-content-pb': theme.spacing(6),
        '--layout-dashboard-content-px': theme.spacing(2.25),
      }}
      sx={{
        [`& .${layoutClasses.hasSidebar}`]: {
          [theme.breakpoints.up(layoutQuery)]: {
            pl: 'var(--layout-nav-vertical-width)',
          },
        },
        ...sx,
      }}
    >
      <Main>{children}</Main>
    </LayoutSection>
  );
}
