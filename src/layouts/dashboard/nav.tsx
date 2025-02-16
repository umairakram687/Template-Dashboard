/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import { useState } from 'react';

import { Divider } from '@mui/material';
import Box from '@mui/material/Box';
import ListItem from '@mui/material/ListItem';
import { useTheme } from '@mui/material/styles';
import ListItemButton from '@mui/material/ListItemButton';
import Drawer, { drawerClasses } from '@mui/material/Drawer';
import { Logo } from 'src/components/logo';
import { usePathname, useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { pxToRem, varAlpha } from 'src/theme/styles';

import { Iconify } from 'src/components/iconify';

import { LogoutDialog } from 'src/components/shared/custom-logout-dialog';
import { useDispatch } from 'react-redux';
import { setAuthUser } from 'src/redux/auth-slice';
import { useGetAllReport } from 'src/hooks/api/use-get-all-report';

// ----------------------------------------------------------------------

export type NavContentProps = {
  data: {
    path: string;
    title: string;
    icon: React.ReactNode;
    info?: React.ReactNode;
  }[];
  slots?: {
    topArea?: React.ReactNode;
    bottomArea?: React.ReactNode;
  };
  sx?: SxProps<Theme>;
  // eslint-disable-next-line react/no-unused-prop-types
  onClose?: () => void;
};

export const NavDesktop = ({
  sx,
  data,
  slots,
  layoutQuery,
}: NavContentProps & { layoutQuery: Breakpoint }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        pt: 2.5,
        top: 0,
        left: 0,
        height: 1,
        display: 'none',
        position: 'fixed',
        flexDirection: 'column',
        bgcolor: 'var(--layout-nav-bg)',
        zIndex: 'var(--layout-nav-zIndex)',
        width: 'var(--layout-nav-vertical-width)',
        borderRight: `1px solid var(--layout-nav-border-color, ${varAlpha(theme.vars.palette.grey['500Channel'], 0.12)})`,
        borderColor: 'grey.light-fade',
        [theme.breakpoints.up(layoutQuery)]: {
          display: 'flex',
        },
        ...sx,
      }}
    >
      <NavContent data={data} slots={slots} />
    </Box>
  );
};

// ----------------------------------------------------------------------

export const NavMobile = ({
  sx,
  data,
  open,
  slots,
  onClose,
}: NavContentProps & { open: boolean; onClose: () => void }) => (
  <Drawer
    open={open}
    onClose={onClose}
    sx={{
      [`& .${drawerClasses.paper}`]: {
        pt: 2.5,
        px: 2.5,
        overflow: 'unset',
        bgcolor: 'var(--layout-nav-bg)',
        width: 'var(--layout-nav-mobile-width)',
        boxShadow: '0 0 4px 0 rgba(0, 0, 0, 4%), 0 2px 4px 0 rgba(0, 0, 0, 4%)',

        ...sx,
      },
    }}
  >
    <NavContent data={data} slots={slots} onClose={onClose} />
  </Drawer>
);

// ----------------------------------------------------------------------

export const NavContent = ({ data, slots, sx, onClose }: NavContentProps) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const { data: allUserData } = useGetAllReport(1);
  const dispatch = useDispatch();
  const router = useRouter();
  const unread = allUserData?.totalUnread || 0;

  const handleLogout = () => {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    dispatch(setAuthUser(false));
    setOpen(false);
    router.push('/sign-in');
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleCloseIcon = () => {
    if (onClose) {
      onClose();
    }
  };

  const handleNav = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <>
      <Box
        sx={{
          py: 0.1,
          display: { lg: 'none', xs: 'flex' },
          alignItems: 'flex-end',
          justifyContent: 'flex-end',
          borderColor: 'grey.fade',
        }}
      >
        <Iconify
          onClick={handleCloseIcon}
          sx={{ cursor: 'pointer' }}
          icon="ic:baseline-cancel"
          color="primary.main"
          width={28}
        />
      </Box>
      <Box
        sx={{ py: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        onClick={handleNav}
      >
        <Logo />
      </Box>
      <Box sx={{ py: 2 }}>
        <Divider />
      </Box>
      {slots?.topArea}
      <Box
        component="nav"
        display="flex"
        flex="1 1 auto"
        justifyContent="space-between"
        flexDirection="column"
        sx={{ ...sx, paddingX: { lg: '20px', sm: '0px' } }}
        paddingBottom={5}
      >
        <Box
          component="ul"
          gap={0.5}
          display="flex"
          flexDirection="column"
          sx={{
            mx: { lg: 0, md: 0, sm: 0, xs: 0 },
          }}
        >
          {data.map((item) => {
            const isActived = item.path === pathname;

            return (
              <ListItem disableGutters disablePadding key={item.title}>
                <ListItemButton
                  disableRipple
                  disableGutters
                  component={RouterLink}
                  href={item.path}
                  onClick={() => handleNav()}
                  sx={{
                    pl: 2,
                    px: 2,
                    py: 1,
                    gap: 2,
                    pr: 1.5,
                    borderRadius: 0.75,
                    typography: 'body2',
                    fontWeight: 'fontWeightMedium',
                    color: 'var(--layout-nav-item-color)',
                    minHeight: 'var(--layout-nav-item-height)',
                    '&:hover': {
                      bgcolor: 'primary.lighter',
                    },
                    ...(isActived && {
                      fontWeight: 'fontWeightSemiBold',
                      bgcolor: 'var(--layout-nav-item-active-bg)',
                      color: 'var(--layout-nav-item-active-color)',
                      '&:hover': {
                        bgcolor: 'primary.main',
                      },
                    }),
                  }}
                >
                  <Box component="span" sx={{ width: 18, height: 18 }}>
                    {item.icon}
                  </Box>

                  <Box
                    component="span"
                    flexGrow={1}
                    sx={{
                      fontSize: '14px',
                      fontWeight: 500,
                    }}
                  >
                    {item.title}
                  </Box>

                  {item.title === 'Report' && (
                    <Box
                      sx={{
                        backgroundColor: isActived ? `#ffffff` : `#D50133`,
                        color: isActived ? `#000000` : `#ffffff`,
                        borderRadius: '20px',
                        width: '19px',
                        display: 'flex',
                        justifyContent: 'center',
                        fontSize: pxToRem(12),
                        fontWeight: 400,
                      }}
                    >
                      {unread === 0 ? '' : unread}
                    </Box>
                  )}

                  {item.info && (
                    <Box
                      component="span"
                      sx={{
                        marginLeft: 'auto',
                        borderRadius: '50%',
                        backgroundColor: 'primary.main',
                        color: 'common.black',
                        padding: '2px 6px',
                        fontSize: '0.75rem',
                        lineHeight: '1rem',
                      }}
                    >
                      {item.info}
                    </Box>
                  )}
                </ListItemButton>
              </ListItem>
            );
          })}
        </Box>

        <Box
          component="div"
          display="flex"
          justifyContent="space-between"
          padding="15px"
          borderRadius="8px"
          onClick={handleClickOpen}
          sx={{ cursor: 'pointer', border: '1px solid', borderColor: 'grey.light-fade' }}
        >
          <Box
            component="span"
            sx={{
              fontWeight: '500',
            }}
          >
            Logout
          </Box>
          <Iconify color="black" icon="tabler:logout-2" />
        </Box>
      </Box>

      {open && <LogoutDialog open={open} handleClose={handleClose} handleLogout={handleLogout} />}

      {slots?.bottomArea}
    </>
  );
};
