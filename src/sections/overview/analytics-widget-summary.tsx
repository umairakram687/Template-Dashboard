/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import type { CardProps } from '@mui/material/Card';

import type { ColorType } from 'src/theme/core/palette';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';

import { fShortenNumber, InputNumberValue } from 'src/utils/format-number';

// ----------------------------------------------------------------------

type Props = CardProps & {
  title: string;
  total?: InputNumberValue;
  percent?: number;
  color?: ColorType;
  icon: React.ReactNode;
};


export function AnalyticsWidgetSummary({
  icon,
  title,
  total = 0,
  percent,
  color = 'primary',
  sx,
  ...other
}: Props) {
  return (
    <Card
      sx={{
        py: 2,
        px: 0.9,
        boxShadow: '2px',
        borderBottom: '4px solid',
        borderColor: `${color}.main`,
        position: 'relative',
        backgroundColor: 'common.white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        gap: {xl: '25px',lg: '20px',  md:'25px', xs:'25px'},
       
        ...sx,
      }}
      {...other}
    >
      <Box sx={{ width: 50, height: 50 }}>{icon}</Box>

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          width: '60%',
        }}
      >
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Box sx={{ mb: 0, typography: 'body1', fontWeight: '600', color: 'grey.primary' }}>
            {title}
          </Box>
          <Box sx={{ typography: 'h4', fontWeight: '700' }}>
            {title === 'Total Earnings' ? `$${total}` : fShortenNumber(total)}
          </Box>
        </Box>
      </Box>
    </Card>
  );
}
