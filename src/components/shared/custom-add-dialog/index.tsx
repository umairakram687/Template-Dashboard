import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { Iconify } from 'src/components/iconify';
import { Box, Stack, TextField, Typography } from '@mui/material';
import { DialogProps } from 'src/types';

const AddDialog: React.FC<DialogProps> = ({
  open,
  handleClose,
  handleChange,
  onSubmit,
  label,
  title,
}) => (
  <>
    <Dialog
      maxWidth="xs"
      fullWidth
      open={open}
      sx={{
        '& .MuiModal-backdrop': {
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
        },
      }}
      onClose={handleClose}
      aria-labelledby="responsive-dialog-title"
    >
      <DialogTitle sx={{ p: '10px' }}>
        <Box display="flex" justifyContent="flex-end">
          <Iconify
            onClick={handleClose}
            sx={{ cursor: 'pointer' }}
            icon="solar:close-circle-bold"
            color="primary.main"
            width={26}
          />
        </Box>
        <Box display="flex" justifyContent="center">
          <Typography variant="h1" sx={{ fontWeight: 800, color: 'common.black' }}>
            {title}
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        <Stack spacing={3} alignItems="center">
          <Box
            sx={{
              width: '100%',
              borderBottom: '1px solid',
              borderColor: 'grey.secondary',
            }}
          />
          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
              placeholder={label}
              onChange={handleChange}
              sx={{
                '& .MuiInputLabel-root': {
                  color: 'grey.main',
                },
                '& .MuiInputLabel-root:hover': {
                  color: 'grey.main',
                },
                backgroundColor: 'grey.fade',
                borderRadius: 1,
              }}
            />
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions
        sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: 2,
          pb: 3,
          px: 3,
        }}
      >
        <Button
          onClick={onSubmit}
          sx={{
            backgroundColor: 'grey.fade',
            color: 'grey.primary',
            width: '50%',
            py: 1.5,
          }}
        >
          <Typography variant="button">Add</Typography>
        </Button>
        <Button
          onClick={handleClose}
          sx={{
            backgroundColor: 'primary.main',
            color: 'common.white',
            width: '50%',
            py: 1.5,
            ':hover': {
              backgroundColor: '#950023',
            },
          }}
        >
          <Typography variant="button">Cancel</Typography>
        </Button>
      </DialogActions>
    </Dialog>
  </>
);

export default AddDialog;
