/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { Avatar, Box, Stack, TableRow, Typography } from '@mui/material';
import DataTable from 'src/routes/components/data-table';
import { DashboardContent } from 'src/layouts/dashboard';
import Header from 'src/layouts/components/header';
import { useEffect, useState } from 'react';
import StyledTableCell from 'src/routes/components/data-table/TableCell';
import { UseGetRecentPurchase } from 'src/hooks/api/use-get-recent-purchase';
import { fDate } from 'src/utils/format-time';
import { useSelector } from 'react-redux';

export function TransactionsView() {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const searchTerm = useSelector((state: any) => state.app.filterName);
  const { data, isLoading } = UseGetRecentPurchase(page, searchTerm);

  const meta = data?.pagination;
  const columns = [
    { id: 'name', label: 'Name' },
    { id: 'email', label: 'Email' },
    { id: 'payment-id', label: 'Payment ID' },
    { id: 'payment-type', label: 'Payment Type' },
    { id: 'date', label: 'Date' },
    { id: 'package', label: 'Package' },
    { id: 'price', label: 'Price' },
  ];

  return (
    <DashboardContent maxWidth="xl">
      <Stack>
        <Header title="Transactions" subTitle="List of all transactions." search />

        {/* table */}
        <Box sx={{ width: { lg: '94%', xs: '100%' } }}>
          <DataTable
            page={page}
            showPagination
            loading={isLoading}
            setPage={setPage}
            columnsData={columns}
            tableRows={data?.data || []}
            rowsPerPage={rowsPerPage}
            count={meta?.totalCount || 0}
            setRowsPerPage={setRowsPerPage}
            TableBodyRow={({ planId, createdAt, userId }) => (
              <TableRow sx={{ borderBottom: '1px solid #ddd' }} key={userId?._id}>
                <StyledTableCell>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'start',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <Avatar sx={{ width: '34px', height: '34px' }} src={userId?.profileImage} />
                    <Typography variant="body1" color="grey.primary" whiteSpace="nowrap">
                      {userId?.firstName} {userId?.lastName}
                    </Typography>
                  </Box>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography variant="body1">{userId?.email ?? '-'}</Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography variant="body1">{planId?._id ?? '-'}</Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography variant="body1" sx={{
                    textTransform: 'capitalize'
                    
                  }}>{planId?.type ?? '-'}</Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography variant="body1">{fDate(createdAt) ?? '-'}</Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography
                    sx={{ color: 'primary.main', textTransform: 'capitalize' }}
                    variant="body1"
                  >
                    {planId?.title ?? '-'}
                  </Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography variant="body1">{`$${planId?.price ?? '-'}`}</Typography>
                </StyledTableCell>
              </TableRow>
            )}
          />
        </Box>
      </Stack>
    </DashboardContent>
  );
}
