/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */

import { TableRow, TableHead } from '@mui/material';
import { StyledTableCellHeader } from './styles';
import React from 'react';
import { TableListHeadProps } from 'src/types';
import { useLocation } from 'react-router-dom';


export default function TableListHead({ columns, headerPadding, headerWidth }: TableListHeadProps) {
  const location = useLocation();
  return (
    <TableHead
      sx={{
        textTransform: 'capitalize',
        backgroundColor: 'grey.primary',
        borderRadius: '80px',
        borderColor: 'grey.primary',
        '& th:first-of-type': {
          borderTopLeftRadius: '8px',
          borderBottomLeftRadius: '8px',
        },
        '& th:last-of-type': {
          borderTopRightRadius: '8px',
          borderBottomRightRadius: '8px',
        },
      }}
    >
      <TableRow>
        {columns.map((column, index) =>
          index === 0 ? (
            <React.Fragment key={index}>
              <StyledTableCellHeader sx={{ py: headerPadding,  width:headerWidth}}>
                {column.label}
              </StyledTableCellHeader>
            </React.Fragment>
          ) : (
            <React.Fragment key={index}>
              <StyledTableCellHeader sx={{ py: headerPadding, px: location.pathname === "/cms"  ? '7px' : '16px 0px'  }}>
                {column.label}
              </StyledTableCellHeader>
            </React.Fragment>
          )
        )}
      </TableRow>
    </TableHead>
  );
}
