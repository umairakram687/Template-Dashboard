/* eslint-disable @typescript-eslint/no-wrapper-object-types */
import { Box, Typography } from '@mui/material';
import React from 'react';
import { userType } from 'src/types';


export const UserHeading: React.FC<userType> = ({ title, description, bg, row }) => (
  <Box
    display="flex"
    flexDirection={row ? 'row' : 'column'}
    gap={row ? 2 : 0.5}
    sx={{
      backgroundColor: bg ? 'grey.fade' : undefined,
      padding: bg ? ' 15px 20px' : undefined,
      borderRadius: bg ? '8px' : undefined,
      whiteSpace:'no-wrap',
      overflowWrap: 'break-word',
    }}
  >
    <Typography variant="body1" sx={{ color: 'common.black', fontWeight: '600' }}>
      {title}
    </Typography>

    <Typography variant="body1" sx={{ color: 'grey.primary', fontWeight: '200', fontFamily: 'lexend' }}>
      {description}
    </Typography>
  </Box>
);
