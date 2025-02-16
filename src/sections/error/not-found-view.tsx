import React from 'react';
import Box from '@mui/material/Box';

import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { SimpleLayout } from 'src/layouts/simple';

// ----------------------------------------------------------------------

export function NotFoundView() {
  return (
    <SimpleLayout content={{ compact: true }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '90vh',
        }}
      >
        <Typography variant="h1" sx={{ mb: 2 }}>
          404 Page Not Found
        </Typography>

        <Typography sx={{ color: 'text.secondary', mb: 5 }}>
          Sorry, we couldn’t find the page you’re looking for. Perhaps you’ve mistyped the URL? Be
          sure to check your spelling.
        </Typography>

        <Button
          component={RouterLink}
          href="/"
          size="large"
          variant="contained"
          sx={{
            backgroundColor: 'primary.main',
          }}
        >
          Go to home
        </Button>
      </Box>
    </SimpleLayout>
  );
}
