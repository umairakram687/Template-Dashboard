/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-wrapper-object-types */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { useEffect, useState, type FC } from 'react';
import { useTable } from 'src/sections/user/view';
import { useNavigate } from 'react-router-dom';
import { Box, Button, IconButton, Stack, Typography } from '@mui/material';
import { Iconify } from 'src/components/iconify';
import { UserTableToolbar } from 'src/sections/user/user-table-toolbar';
import { AccountPopover } from './account-popover';
import BlocKDialog from 'src/components/shared/custom-block-dialog';
import { useDispatch, useSelector } from 'react-redux';
import { SvgColor } from 'src/components/svg-color';
import { setFilterName } from 'src/redux/app-slice';
import { usePathname } from 'src/routes/hooks';
import { HeaderProps } from 'src/types';

const Header: FC<HeaderProps> = ({ title, subTitle, search, icon, btn, selectedValue }) => {
  const table = useTable();
  const dispatch = useDispatch();
  const pathname = usePathname();
  const appState = useSelector((state: any) => state.app);
  const currentURL = window.location.href;
  const navigate = useNavigate();
  const [isOpenDialog, setIsOpenDialog] = useState(false);

  const handleDialog = () => {
    setIsOpenDialog(true);
  };

  useEffect(() => {
    dispatch(setFilterName(''));
  }, [pathname, dispatch]);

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
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'start',
          pt: { lg: 4, md: 2, xs: 2 },
          px: icon ? '0.1' : '0.2',
        }}
      >
        <Box display="flex" sx={{ gap: icon ? '10px' : 0, px: icon ? '10px' : 0 }}>
          {icon && (
            <Box>
              <IconButton
                edge="start"
                onClick={() => navigate(-1)}
                sx={{
                  backgroundColor: 'primary.main',
                  borderRadius: '8px',
                  ':hover': { backgroundColor: 'primary.main' },
                }}
              >
                <Iconify color="common.white" icon="weui:back-filled" width="15px" height="15px" />
              </IconButton>
            </Box>
          )}
          <Stack>
            <Typography variant="h1">{title || ''} </Typography>
            <Typography variant="subtitle1" color="grey.secondary">
              {subTitle || ''}
            </Typography>
          </Stack>
        </Box>
        <Box
          gap={1}
          display={{ lg: 'flex', md: 'none', sm: 'none', xs: 'none' }}
          alignItems="center"
        >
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
      {isOpenDialog &&
        (currentURL.includes('blocked-users') ? (
          <BlocKDialog
            userIds={selectedValue}
            title="Are you sure you want to unblock this user? "
            open={isOpenDialog}
            handleClose={() => setIsOpenDialog(false)}
          />
        ) : (
          <BlocKDialog
            userIds={selectedValue}
            title="Are you sure you want to block this user? "
            open={isOpenDialog}
            handleClose={() => setIsOpenDialog(false)}
          />
        ))}
      {/* <Searchbar /> */}

      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: { xs: 'flex-start', lg: 'flex-end', sm: 'flex-end' },
          alignItems: 'center',
          width: { md: '100%', lg: '94%' },
          paddingX: 0,
          paddingY: 0.5,
          gap: { lg: 2, md: 2, xs: 0 },
        }}
      >
        {btn && (
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: { sm: 'center', xs: 'space-between' },
              alignItems: 'center',
              width: '100%',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: { xs: 'space-between', sm: 'flex-start', md: 'flex-end' },
                alignItems: 'center',
                width: '100%',
                gap: 2,
              }}
            >
              <Box>
                <Typography
                  variant="body1"
                  sx={{
                    paddingY: '20px',
                    fontWeight: '600',
                    color: 'grey.primary',
                  }}
                >
                  Total Selected:{' '}
                  <Box component="span" sx={{ color: 'common.black' }}>
                    {selectedValue?.length}
                  </Box>
                </Typography>
              </Box>
              <Box>
                <Button
                  variant="contained"
                  onClick={handleDialog}
                  disabled={selectedValue?.length === 0}
                  sx={{
                    borderRadius: '6px',
                    padding: '8px 20px',
                    fontWeight: '600',
                    cursor: (selectedValue?.length || 0) > 0 ? 'cursor' : 'not-allowed',
                  }}
                >
                  {currentURL.includes('blocked-users') ? 'Unblock' : 'Block'}
                </Button>
              </Box>
            </Box>
          </Box>
        )}
        {search && (
          <Box
            sx={{
              width: '100%',
              maxWidth: { md: '200px', sm: '200px', xs: '100%' },
              minWidth: '200px',
              '@media (max-width: 600px)': {
                width: '100%',
              },
            }}
          >
            <UserTableToolbar
              numSelected={table.selected.length}
              filterName={appState.filterName}
            />
          </Box>
        )}
      </Box>
    </>
  );
};

export default Header;
