import React from 'react';
import { Box, TableRow, Typography } from '@mui/material';

import DataTable from 'src/routes/components/data-table';
import StyledTableCell from 'src/routes/components/data-table/TableCell';
import { CMSPropsTypes } from 'src/types';
import { CMSDropDown } from 'src/sections/cms/sections/dropdown/cms-dropdown';

export const Model: React.FC<CMSPropsTypes> = ({
  columns,
  data,
  isLoading,
  modelName,
  page,
  setPage,
  rowsPerPage,
  setRowsPerPage,
}: CMSPropsTypes) => (
  <Box sx={{ width: { lg: '94%', xs: '100%' } }}>
    <DataTable
      headerWidth="410px"
      headerPadding="7px"
      page={page}
      showPagination
      loading={isLoading}
      setPage={setPage}
      columnsData={columns}
      tableRows={data?.data}
      rowsPerPage={rowsPerPage}
      count={data?.pagination?.totalCount || 0}
      setRowsPerPage={setRowsPerPage}
      TableBodyRow={({ _id, label, name }) => (
        <TableRow sx={{ borderBottom: '1px solid #ddd', height: '0px' }}>
          <StyledTableCell sx={{ width: '40%', maxWidth: '350px' }}>
            <Typography variant="body1" sx={{ color: 'grey.primary' }}>
              {_id || '-'}
            </Typography>
          </StyledTableCell>
          <StyledTableCell sx={{ width: '33%', color: 'gray.primary' }}>
            <Typography variant="body1" sx={{ color: 'grey.primary' }}>
              {modelName === 'Hobbies' ? name : label || '-'}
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
            <CMSDropDown
              data={{
                id: _id,
                label,
                name,
                modelName: modelName ?? '',
              }}
            />
          </StyledTableCell>
        </TableRow>
      )}
    />
  </Box>
);
