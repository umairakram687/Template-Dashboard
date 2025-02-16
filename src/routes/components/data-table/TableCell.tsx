import React from 'react';
import { TableCell, TableCellProps } from '@mui/material';

interface Props extends TableCellProps {
  children?: React.ReactNode;
}

// Reusable TableCell with common styling
const StyledTableCell: React.FC<Props> = ({ children, ...props }) => (
  <TableCell
    sx={{ py: '30px', paddingX: '20px', color: 'grey.primary', whiteSpace: 'nowrap' ,width:{xl:'560px'}}}
    {...props}
  >
    {children}
  </TableCell>
);
export default StyledTableCell;
