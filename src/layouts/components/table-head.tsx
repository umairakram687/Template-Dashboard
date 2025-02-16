import React from 'react';
import {
  TableHead,
  TableRow,
  TableCell,
} from '@mui/material';

function TableHeader() {
  return (
    <>
      <TableHead
        sx={{
          backgroundColor: 'grey.primary',
          borderRadius: '80px',

          borderColor: 'grey.primary',
          '& th:first-of-type': {
            borderTopLeftRadius: '12px',
            borderBottomLeftRadius: '12px',
          },
          '& th:last-of-type': {
            borderTopRightRadius: '12px',
            borderBottomRightRadius: '12px',
          },
        }}
      >
        <TableRow>
          <TableCell
            sx={{
              color: 'common.white',
            }}
          >
            Name
          </TableCell>
          <TableCell sx={{ color: 'common.white' }}>Email</TableCell>
          <TableCell sx={{ color: 'common.white' }}>Date</TableCell>
          <TableCell sx={{ color: 'common.white' }}>Package</TableCell>
        </TableRow>
      </TableHead>
    </>
  );
}

export default TableHeader;
