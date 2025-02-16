/* eslint-disable @typescript-eslint/no-unused-vars */
// @mui
import { styled } from '@mui/material/styles';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import {
  TableContainer as MuiTableContainer,
  TablePagination as MuiTablePagination,
} from '@mui/material';

export const StyledTableCellHeader = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: 'grey.primary',
    color: theme.palette.common.white,
    border: 'none',
    whiteSpace: 'nowrap',
  },
  [`&.${tableCellClasses.body}`]: {
    color: theme.palette.common.white,
    fontSize: 16,
    fontWeight: 600,
    whiteSpace: 'nowrap',
  },
}));

export const TableContainer = styled(MuiTableContainer)(({ theme }) => ({
  minWidth: 800,
}));

export const TablePagination = styled(MuiTablePagination)(({ theme }) => ({
  backgroundColor: theme.palette.secondary.main,
  color: theme.palette.common.white,
  borderRadius: `0 0 ${theme.spacing(1.5)} ${theme.spacing(1.5)}`,
}));
