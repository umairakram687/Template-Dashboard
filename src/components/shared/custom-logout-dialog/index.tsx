import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Iconify } from 'src/components/iconify';
import { Box, Typography } from '@mui/material';
import { DialogProps } from 'src/types';

export const LogoutDialog: React.FC<DialogProps> = ({ open, handleClose, handleLogout }) => (
  <>
    <Dialog
      maxWidth="lg"
      open={open}
      onClose={handleClose}
      sx={{
        width: '100%',
        '& .MuiModal-backdrop': {
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
        },
      }}
      aria-labelledby="responsive-dialog-title"
    >
      <Box
        sx={{
          width: { xs: '250px', sm: '300px', md: '350px', lg: '350px', xl: '370px' },
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          '&.MuiPaper-root': {
            borderRadius: '16px',
          },
        }}
      >
        <Box sx={{ width: '100' }}>
          <DialogTitle sx={{ display: 'flex', justifyContent: 'flex-end', p: '10px' }}>
            <Iconify
              onClick={handleClose}
              sx={{ cursor: 'pointer' }}
              icon="solar:close-circle-bold"
              color="primary.main"
              width={29}
            />
          </DialogTitle>
          <DialogContent sx={{ px: { sm: '30px', xs: '10px', lg: '30px' }, p: 0 }}>
            <DialogContentText>
              <Typography
                sx={{
                  textAlign: 'center',
                  color: 'common.black',
                  px: { xs: '10px', lg: '20px' },
                  py: '10px',
                }}
                variant="h6"
              >
                Are you sure you want to logout from dashboard?
              </Typography>
            </DialogContentText>
          </DialogContent>
          <DialogActions
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', lg: 'row' },
              justifyContent: 'center',
              gap: { xs: 1, lg: 2 },
              p: '20px 20px',
              '& .MuiDialogActions-root': {
                marginLeft: '0px',
              },
            }}
          >
            <Button
              onClick={handleLogout}
              sx={{
                backgroundColor: 'grey.fade',
                color: 'grey.primary',
                width: '100%',
                p: '10px 30px',
                fontWeight: '500',
              }}
            >
              Logout
            </Button>
            <Button
              onClick={handleClose}
              sx={{
                backgroundColor: 'primary.main',
                color: 'common.white',
                width: '100%',
                p: '10px 30px',
                fontWeight: '700',
                marginLeft: 0,
                ':hover': {
                  backgroundColor: '#950023',
                },
              }}
            >
              Cancel
            </Button>
          </DialogActions>
        </Box>
      </Box>
    </Dialog>
  </>
);
