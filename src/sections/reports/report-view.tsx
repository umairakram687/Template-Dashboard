/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { Avatar, Box, Stack, TableRow, Typography } from '@mui/material';

import DataTable from 'src/routes/components/data-table';

import { DashboardContent } from 'src/layouts/dashboard';
import Header from 'src/layouts/components/header';
import { useState } from 'react';
import StyledTableCell from 'src/routes/components/data-table/TableCell';
import { ReportDropDown } from './drop-down-report';

import { useGetAllReport } from 'src/hooks/api/use-get-all-report';
import { fDate } from 'src/utils/format-time';
import { useSelector } from 'react-redux';

const Reports = () => {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const searchTerm = useSelector((state: any) => state.app.filterName);
  const { data, isLoading } = useGetAllReport(page, searchTerm);
  const tableRows = data?.data;
  const pagination = data?.pagination;

  const columns = [
    { id: 'name', label: 'Name' },
    { id: 'email', label: 'Email' },
    { id: 'lastReportDate', label: 'Last Report Date' },
    { id: 'reason', label: 'Reason' },
    { id: 'totalReports', label: 'Total Reports' },
    { id: 'action', label: '' },
  ];

  const trunateText = (text: string, maxLength: 30, fallback: string = '-') => {
    if (!text) {
      return fallback;
    }
    return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
  };

  return (
    <DashboardContent maxWidth="xl">
      <Stack>
        <Header
          title="Reports"
          subTitle="See all Reported users and take actions accordingly."
          search
        />
        <Box sx={{ width: { lg: '94%', xs: '100%' } }}>
          <DataTable
            page={page}
            showPagination
            loading={isLoading}
            setPage={setPage}
            columnsData={columns}
            tableRows={tableRows || []}
            rowsPerPage={rowsPerPage}
            count={pagination?.totalCount}
            setRowsPerPage={setRowsPerPage}
            TableBodyRow={({
              firstName,
              lastName,
              email,
              lastReport,
              reportCount,
              userId,
              profileImage,
              hasUnread,
            }) => (
              <TableRow
                sx={{
                  borderBottom: '1px solid #ddd',
                  backgroundColor: hasUnread && 'primary.lightRed',
                }}
              >
                <StyledTableCell >
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'start',
                      alignItems: 'center',
                      gap: 1,
                      color: 'grey.primary',
                    }}
                  >
                    <Avatar sx={{ width: '34px', height: '34px' }} src={profileImage} />
                    <Typography
                      variant="body1"
                      sx={{
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {firstName || lastName ? `${firstName} ${lastName}` : '-'}
                    </Typography>
                  </Box>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography variant="body1">{email ?? '-'}</Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography variant="body1">{fDate(lastReport?.createdAt) ?? '-'}</Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography
                    variant="body1"
                    sx={{
                      whiteSpace: 'normal',
                      textTransform: 'capitalize',
                    }}
                  >
                    {trunateText(lastReport?.reason, 30) ?? '-'}
                  </Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography variant="body1" sx={{ color: 'primary.main' }}>
                    {reportCount ?? '-'}
                  </Typography>
                </StyledTableCell>
                <StyledTableCell
                  sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    padding: '36px 0px',
                    alignContent: 'flex-end',
                    alignItems: 'flex-end',
                  }}
                >
                  <ReportDropDown userId={userId} />
                </StyledTableCell>
              </TableRow>
            )}
          />
        </Box>
      </Stack>
    </DashboardContent>
  );
};
export default Reports;
