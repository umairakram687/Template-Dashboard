/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import React, { useMemo } from 'react';
import {
  Box,
 
  Table,
  Paper,
  Skeleton,
  TableRow,
  TableBody,
  TableCell,
  Typography,
  TableContainer,

} from '@mui/material';

// import { applySortFilter } from 'src/utils/filtered-rows';
import TableListHead from './table-header';
import CustomPaginationComponent from 'src/components/shared/custom-pagination';
import { useSelector } from 'react-redux';
import { DataTableProps } from 'src/types';



const DataTable: React.FC<DataTableProps> = ({
  columnsData,
  tableRows,
  loading,
  TableBodyRow,
  page,
  count,
  headerPadding,
  setPage = () => {},
  rowsPerPage = 12,
  setRowsPerPage = () => {},
  showPagination = true,
  dashboardPage,
  headerWidth
}) => {
  const handlePageChange = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPage(0);
    setRowsPerPage(parseInt(event.target.value, 10));
  };

  const appState = useSelector((state: any) => state.app);
  const filteredRows = tableRows
  const isTableEmpty = useMemo(() => tableRows?.length === 0 && !loading, [tableRows, loading]);

  const isFilterNotFound = useMemo(
    () => !isTableEmpty && filteredRows?.length === 0 && !!appState.filterName,
    [appState.filterName, filteredRows?.length, isTableEmpty]
  );

  return (
    <>
      <Box
        sx={
          !dashboardPage
            ? {
                border: '1px solid',
                borderRadius: '20px',
                borderColor: 'grey.lighter',
                p: {
                  md: '16px 20px',
                  xs:  '16px 08px',
                },
                backgroundColor: 'common.white',
              }
            : {}
        }
      >
        <TableContainer>
          <Table>
            <TableListHead columns={columnsData} headerPadding={headerPadding} headerWidth= {headerWidth} />
            <TableBody>
              {!loading &&
                filteredRows?.map((item: any) => <TableBodyRow key={item._id} {...item} />)}
              {loading &&
                [...Array(rowsPerPage)]?.map((_, idx) => (
                  <TableRow key={idx}>
                    {columnsData?.map((column, index) => (
                      <TableCell key={index}>
                        <Box px={0} py={3}>
                          <Skeleton variant="rounded" animation="wave" width="100%" height={30} />
                        </Box>
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              {isTableEmpty && (
                <TableRow>
                  <TableCell align="center" colSpan={columnsData.length} sx={{ py: 3 }}>
                    <Paper
                      sx={{
                        textAlign: 'center',
                        bgcolor: 'transparent',
                      }}
                    >
                      <Box
                        component="img"
                        src="/assets/icons/table/no-feed.svg"
                        alt="No Data"
                        sx={{ maxWidth: 150, mb: 2 }}
                      />
                      <Typography variant="body1" paragraph color="primary.main">
                        No Data Available
                      </Typography>
                    </Paper>
                  </TableCell>
                </TableRow>
              )}
              {!loading && isFilterNotFound && (
                <TableRow>
                  <TableCell align="center" colSpan={columnsData.length} sx={{ py: 5 }}>
                    <Paper
                      sx={{
                        textAlign: 'center',
                        bgcolor: 'transparent',
                      }}
                    >
                      <Typography variant="h6" paragraph color="primary.main">
                        Not found
                      </Typography>
                    </Paper>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        
        </TableContainer>
        {showPagination && (
            <CustomPaginationComponent
              page={page}
              count={count}
              rowsPerPage={rowsPerPage}
              onPageChange={handlePageChange}
              rowsPerPageOptions={[5, 10, 25, 50, 100]}
              onRowsPerPageChange={handleRowsPerPageChange}
            />
          )}
      </Box>
    </>
  );
};

export default DataTable;