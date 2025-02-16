import React from 'react';

import { Box, DialogContent, DialogContentText, Typography } from '@mui/material';
import { toast } from 'react-toastify';
import { Iconify } from 'src/components/iconify';

export const notify = (status: string, message: string) => {
  toast(ToastifyContent(status, message), {
    closeButton: false,
    autoClose: 1000,
    progressClassName: status === 'success' ? 'custom-success-progress' : 'custom-error-progress',
    type: status === 'success' ? 'success' : 'error',
    icon:
      status === 'success' ? (
        <Iconify icon="ep:success-filled" color="#3EA94F" width={26} />
      ) : (
        <Iconify icon="si:error-fill" color="#D50133" width={26} />
      ),
  });
};

export const ToastifyContent = (status: string, message: string) => (
  <Box display="flex" width="100%" gap={1} paddingLeft={1.5}>
    <Box>
      <DialogContent sx={{ padding: 0}}>
        <DialogContentText>
          <Typography
            sx={{
              color: status === 'success' ? 'custom-success-progress' : 'error.main',
              fontWeight: '700',
              fontSize: '16px',
              lineHeight: '20px',
              textTransform: 'capitalize',
            }}
            variant="h6"
          >
            {status}
          </Typography>
          <Typography
            sx={{ textAlign: 'left', color: 'grey.light', padding: 0, fontSize: '14px' }}
            variant="body1"
          >
            {message}
          </Typography>
        </DialogContentText>
      </DialogContent>
    </Box>
  </Box>
);
