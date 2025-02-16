import { styled } from '@mui/system';
import React, { FC } from 'react';
import {
  Box,
  Pagination,
  PaginationItem,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { TableProps } from 'src/types';

const CustomPagination = styled(Pagination)(({ theme }) => ({
  '& .MuiPagination-ul': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: { xs: 0, sm: theme.spacing(1) },
  },
  '& .MuiPaginationItem-root': {
    fontSize: '16px',
    fontWeight: '300',
    color: theme.palette.grey.secondary,
  },

  '& .Mui-selected': {
    fontWeight: '300',
    color: theme.palette.primary.main,
    backgroundColor: '#fff !important',
    border: `1px solid ${theme.palette.primary.main}`,
    borderRadius: '50%',
  },
  '& .MuiPaginationItem-ellipsis': {
    color: 'gray.main',
  },
}));

const CustomPaginationComponent: FC<TableProps> = ({ count, page, rowsPerPage, onPageChange }) => {
  const totalCount = count;
  const startIndex = (page - 1) * rowsPerPage + 1;
  const lastIndex = Math.min(page * rowsPerPage, totalCount);
  const totalPageCount = Math.ceil(totalCount / rowsPerPage);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: { xs: 'flex-end' },
        pt: 2,
        color: 'primary.main',
        alignItems: 'center',
        gap: 0.5,
        whiteSpace: 'nowrap',
        width: '100%',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'end',
        }}
      >
        <Typography sx={{ fontWeight: '200', color: 'common.black' }}>
          Result {startIndex || 0}-{lastIndex || 0} of {totalCount}
        </Typography>
      </Box>
      <CustomPagination
        componentName="div"
        count={totalPageCount}
        page={page}
        onChange={onPageChange}
        variant="text"
        shape="circular"
        siblingCount={isSmallScreen ? 0 : 1}
        boundaryCount={isSmallScreen ? 1 : 2}
        renderItem={(item) => <PaginationItem {...item} />}
      />
    </Box>
  );
};

export default CustomPaginationComponent;
