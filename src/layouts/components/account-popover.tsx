/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import type { IconButtonProps } from '@mui/material/IconButton';

import { useState, useCallback, useEffect } from 'react';

import Avatar from '@mui/material/Avatar';
import Popover from '@mui/material/Popover';

import MenuList from '@mui/material/MenuList';

import IconButton from '@mui/material/IconButton';
import MenuItem, { menuItemClasses } from '@mui/material/MenuItem';

import { useRouter, usePathname } from 'src/routes/hooks';

import { LogoutDialog } from 'src/components/shared/custom-logout-dialog';

import { setAuthUser } from 'src/redux/auth-slice';
import { useDispatch, useSelector } from 'react-redux';
import { notify } from 'src/utils/toaster';

// ----------------------------------------------------------------------

export type AccountPopoverProps = IconButtonProps & {
  data?: {
    label: string;
    href: string;
    icon?: React.ReactNode;
    info?: React.ReactNode;
  }[];
};

export function AccountPopover({ data = [], sx, ...other }: AccountPopoverProps) {
  const router = useRouter();

  const pathname = usePathname();
  const dispatch = useDispatch();
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const [isOpenDialog, setIsOpenDialog] = useState(false);
  const handleOpenPopover = (event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  };

  const handleClosePopover = () => {
    setOpenPopover(null);
  };

  const handleClickItem = (path: string, label: string) => {
    if (label === 'Logout') {
      setIsOpenDialog(true);
      return null;
    }
    router.push(path);
    handleClose();
    return null;
  };

  const { getUserInfo } = useSelector((state: any) => state.authUser);

  const handleLogout = () => {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    dispatch(setAuthUser(false));
    notify('success', 'Logout successfull');
    router.push('/sign-in');
  };

  const handleClose = () => {
    setIsOpenDialog(false);
    setOpenPopover(null);
  };

  return (
    <>
      <IconButton
        onClick={handleOpenPopover}
        disableRipple
        sx={{
          p: '2px',
          width: 40,
          height: 40,

          ...sx,
        }}
        {...other}
      >
        <Avatar src={getUserInfo.data?.profileImage} sx={{ width: 1, height: 1 }} />
      </IconButton>

      <Popover
        disableScrollLock
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: { width: 200, p: '15px' },
          },
        }}
      >
        <MenuList
          sx={{
            p: 2,
            gap: 0.5,
            display: 'flex',
            flexDirection: 'column',
            [`& .${menuItemClasses.root}`]: {
              px: 1,
              py: 1.3,
              gap: 2,
              borderRadius: 0.75,
              color: {},
              fontWeight: 300,
              cursor: 'pointer',

              '&:hover': { backgroundColor: 'primary.lighter' },
              [`&.${menuItemClasses.selected}`]: {
                color: 'text.primary',
              },
            },
          }}
        >
          {data.map((option) => (
            <MenuItem
              key={option.label}
              selected={option.href === pathname}
              sx={{
                color: option.label === 'Logout' ? 'primary.main' : 'common.black',
              }}
              onClick={() => {
                handleClickItem(option.href, option.label);
              }}
            >
              {option.icon}
              {option.label}
            </MenuItem>
          ))}
        </MenuList>
        {isOpenDialog && (
          <LogoutDialog
            open={!!isOpenDialog}
            handleClose={handleClose}
            handleLogout={handleLogout}
          />
        )}
      </Popover>
    </>
  );
}
