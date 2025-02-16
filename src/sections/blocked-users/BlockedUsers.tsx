/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { Avatar, Box, Checkbox, Stack, TableRow, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Iconify } from 'src/components/iconify';
import Header from 'src/layouts/components/header';
import { DashboardContent } from 'src/layouts/dashboard';
import DataTable from 'src/routes/components/data-table';
import StyledTableCell from 'src/routes/components/data-table/TableCell';
import { fDate } from 'src/utils/format-time';
import { BlockDropDown } from './block-dropdown';
import { UseGetAllUsers } from 'src/hooks/api/use-get-all-user';
import { useSelector } from 'react-redux';

const BlockedUsers = () => {
  const [page, setPage] = useState(1);
  const [isCheckBoxSelected, setIsCheckBoxSelected] = useState<string[]>([]);
  const searchTerm = useSelector((state: any) => state.app.filterName);
  const { data, isLoading } = UseGetAllUsers(page, false,searchTerm);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const meta = data?.pagination;

  useEffect(() => {
    setIsCheckBoxSelected([]);
  }, [page, rowsPerPage, data?.data]);


  const handleChecked = (id: string) => {
    setIsCheckBoxSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isAllSelected = data?.data?.length > 0 && isCheckBoxSelected.length === data?.data?.length;
  const handleAllChecked = () => {
    if (isCheckBoxSelected) {
      setIsCheckBoxSelected([]);
    }
    if (isAllSelected) {
      setIsCheckBoxSelected([]);
    } else {
      data?.data.map((item: any) => setIsCheckBoxSelected((prev) => [...prev, item._id]));
    }
  };
 


  const columns = [
    {
      id: 'checkBox',
      label: (
        <Checkbox
          checked={isAllSelected}
          onChange={() => handleAllChecked()}
          disableRipple
          sx={{
            padding: '0px',
            '&.Mui-checked': {
              color: 'white',
            },
            '& .MuiSvgIcon-root': {
              fontSize: '22px',
            },
            color: 'white',
          }}
        />
      ),
      align: 'center',
    },
    { id: 'name', label: 'Name' },
    { id: 'email', label: 'Email' },
    { id: 'gender', label: 'Gender' },
    { id: 'blockedOn', label: 'Blocked On' },
    { id: 'kisses', label: 'Remaning Kisses' },
    { id: 'status', label: 'Status' },
    { id: 'action', label: '' },
  ];

  return (
    <DashboardContent>
      <Stack spacing={0.5}>
        <Header
          title="Blocked Users"
          subTitle="List of all blocked users and their details."
          btn
          search
          selectedValue={isCheckBoxSelected}
        />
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
            TableBodyRow={({
              _id,
              firstName,
              lastName,
              email,
              gender,    
              remainingActions,
              isActive,
              profileImage,
              createdAt,
            }) => (
              <TableRow sx={{ borderBottom: '1px solid #ddd' }}>
                <StyledTableCell sx={{ paddingX: '15px', paddingY: '30px' }}>
                  <Checkbox
                    checked={isAllSelected || isCheckBoxSelected.includes(_id)}
                    onChange={() => handleChecked(_id)}
                    disableRipple
                    sx={{
                      '&.Mui-checked': {
                        color: 'primary.main',
                      },
                      '& .MuiSvgIcon-root': {
                        fontSize: '22px',
                      },
                      padding: '0px',
                    }}
                  />
                </StyledTableCell>
                <StyledTableCell>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'start',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <Avatar sx={{ width: '34px', height: '34px' }} src={profileImage} />
                    <Typography variant="body1">{`${firstName} ${lastName}`}</Typography>
                  </Box>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography variant="body1">{email || '-'}</Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography variant="body1">{gender || '-'}</Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography variant="body1">{fDate(createdAt) || '-'}</Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography sx={{ textAlign:'center' }} variant="body1">
                    {remainingActions?.totalKisses || 0}
                  </Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Box
                    sx={{
                      backgroundColor: isActive === 'Active' ? 'success.light' : 'primary.lightRed',
                      color: isActive === 'Active' ? 'success.main' : 'primary.main',
                      borderRadius: '6px',
                      py: 0.5,
                      px: 1,
                      minWidth: '90px',
                      maxWidth: '90px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography variant="body1">
                      {isActive?.toString() === 'false' && 'Blocked'}
                    </Typography>
                  </Box>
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
                  <Box sx={{ display: 'flex' }}>
                    <Box
                      sx={{ px: '10px', pt: 0.5, display: 'flex', justifyContent: 'space-between' }}
                    >
                      <Link to={`/blocked-users/user-details/${_id}`}>
                        <Iconify
                          icon="solar:eye-bold"
                          width="24px"
                          color="common.white"
                          sx={{
                            backgroundColor: 'primary.main',
                            borderRadius: '4px',
                            padding: '5px',
                          }}
                        />
                      </Link>
                    </Box>

                    <BlockDropDown userId={_id} />
                  </Box>
                </StyledTableCell>
              </TableRow>
            )}
          />
        </Box>
      </Stack>
    </DashboardContent>
  );
};

export default BlockedUsers;
