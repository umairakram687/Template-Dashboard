/* eslint-disable no-constant-binary-expression */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/no-unused-prop-types */

import React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Iconify } from 'src/components/iconify';
import { Box, Typography } from '@mui/material';
import { useBlockUser } from 'src/hooks/api/use-block-user';
import { debounce } from 'lodash';
import { BlockDialogProps } from 'src/types';

const BlocKDialog: React.FC<BlockDialogProps> = ({ open, handleClose, title, userIds }) => {
  const { mutate, isLoading } = useBlockUser();

  const formattedUserIds = Array.isArray(userIds) ? userIds : [userIds];

  const buttonTitle = title.includes('Unblock') || title.includes('unblock') ? 'unblock' : 'block';
  const replaceTitle =
    formattedUserIds.length > 1
      ? `Are you sure you want to ${buttonTitle} these users?`
      : `Are you sure you want to ${buttonTitle}  this user?`;

  const handleAction = debounce(() => {
    if (!userIds) {
      console.error('User ID is missing');
    }

    mutate(
      {
        userIds: formattedUserIds,
        action: title.toLowerCase().includes('unblock') ? 'Remove' : 'Add',
      },
      {
        onSuccess: () => {
          handleClose();
        },
        onError: (error) => {
          console.error('Something went wrong:', error);
        },
      }
    );
  }, 500);

  return (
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
                icon="solar:close-circle-bold"
                color="primary.main"
                width={29}
                cursor="pointer"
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
                    textTransform: 'Capitailze',
                  }}
                  variant="h6"
                >
                  {replaceTitle}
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
                onClick={handleAction}
                disabled={isLoading}
                sx={{
                  backgroundColor: 'grey.fade',
                  color: 'grey.primary',
                  width: '100%',
                  p: '10px 23px',
                  fontWeight: '700',
                }}
              >
                <Typography
                  variant="button"
                  sx={{
                    textTransform: 'capitalize',
                  }}
                >
                  {buttonTitle} {formattedUserIds.length > 1 ? 'Users' : 'User'}
                </Typography>
              </Button>
              <Button
                onClick={handleClose}
                sx={{
                  backgroundColor: 'primary.main',
                  color: 'common.white',
                  width: '100%',
                  p: '10px 23px',
                  fontWeight: '500',
                  marginLeft: 0,
                  ':hover': {
                    backgroundColor: '#950023',
                  },
                }}
              >
                <Typography variant="button">Cancel</Typography>
              </Button>
            </DialogActions>
          </Box>
        </Box>
      </Dialog>
    </>
  );
};

export default BlocKDialog;
