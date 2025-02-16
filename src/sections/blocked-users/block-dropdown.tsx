/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';

import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { Box, IconButton } from '@mui/material';
import BlocKDialog from 'src/components/shared/custom-block-dialog';
import { Iconify } from 'src/components/iconify';


export const BlockDropDown = ({userId }: any) => {
  const [isBlockUser, setIsBlockUser] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const openBlockDialog = () => {
    setIsBlockUser(true);
  };

  const handleDropDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(e.currentTarget);
  };

  React.useEffect(() => {
    window.addEventListener("scroll", () =>   setAnchorEl(null));
  }, []);
  return (
    <>
      <IconButton onClick={(e) => handleDropDown(e)} sx={{ padding: '0px' }} disableRipple>
        <Iconify icon="zondicons:dots-horizontal-triple" />
      </IconButton>
      <Box>
        <Menu
          id="demo-positioned-menu"
          open={!!anchorEl}
          anchorEl={anchorEl}
          onClose={() => setAnchorEl(null)}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          PaperProps={{
            sx: {
              width: '200px',
              height: 'auto',
              maxHeight: '400px',
              overflowY: 'auto',
              padding: '5px',
            },
          }}
          disableScrollLock
        >
          <MenuItem
            sx={{
              ':hover': {
                backgroundColor: 'primary.main',

                color: 'common.white',

                borderRadius: '4px',
              },
              padding: '10px 10px',
            }}
            onClick={() => openBlockDialog()}
          >
            Unblock User
          </MenuItem>
        </Menu>
      </Box>
      {isBlockUser && (
        <BlocKDialog
        userIds={userId}
          title="Are you sure you want to unblock this user? "
          open={isBlockUser}
          handleClose={() => {
            setIsBlockUser(false);
            setAnchorEl(null);
          }}
        />
      )}
    </>
  );
};
