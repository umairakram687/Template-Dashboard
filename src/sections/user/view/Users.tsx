/* eslint-disable no-constant-binary-expression */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { Avatar, Box, Checkbox, Stack, TableRow, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Iconify } from 'src/components/iconify';
import { UseGetAllUsers } from 'src/hooks/api/use-get-all-user';
import Header from 'src/layouts/components/header';
import { DashboardContent } from 'src/layouts/dashboard';
import DataTable from 'src/routes/components/data-table';
import StyledTableCell from 'src/routes/components/data-table/TableCell';
import { fDate } from 'src/utils/format-time';

const UsersPage = () => {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const searchTerm = useSelector((state: any) => state.app.filterName);
  const { data, isLoading } = UseGetAllUsers(page, true, searchTerm);
  const [isCheckBoxSelected, setIsCheckBoxSelected] = useState<string[]>([]);
  const meta = data?.pagination;

  const usersData = {
    columnsData: (isAllSelected: boolean | undefined) => [
      {
        id: 'checkBox',
        label: (
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Checkbox
              title="Name"
              checked={isAllSelected}
              onChange={() => handleAllChecked()}
              disableRipple
              sx={{
                paddingRight: '0px',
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
            <Typography sx={{ fontWeight: 600 }}> Name</Typography>
          </Box>
        ),
      },
      { id: 'email', label: 'Email' },
      { id: 'gender', label: 'Gender' },
      { id: 'signupDate', label: 'Signup Date' },
      { id: 'remainingKisses', label: 'Remaining Kisses' },
      { id: 'accountType', label: 'Account Type' },
      { id: 'status', label: 'Status' },
      { id: 'action', label: '' },
    ],
  };

  useEffect(() => {
    setIsCheckBoxSelected([]);
  }, [page, rowsPerPage, data?.data]);

  const handleChecked = (id: string) => {
    setIsCheckBoxSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isAllSelected = data?.data.length > 0 && isCheckBoxSelected.length === data?.data?.length;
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

  return (
    <DashboardContent>
      <Stack spacing={0.5}>
        <Header
          title="Users"
          subTitle="List of all users and their details."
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
            columnsData={usersData.columnsData(isAllSelected)}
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
              createdAt,
              remainingActions,
              accountType,
              isActive,
              profileImage,
            }) => (
              <TableRow sx={{ borderBottom: '1px solid #ddd' }}>
                <StyledTableCell sx={{ paddingX: '15px' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      gap: 2,
                    }}
                  >
                    <Checkbox
                      checked={isAllSelected || isCheckBoxSelected.includes(_id)}
                      onChange={() => handleChecked(_id)}
                      disableRipple
                      sx={{
                        '& .MuiSvgIcon-root': {
                          fontSize: '22px',
                        },
                        padding: '0px',
                      }}
                    />
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'start',
                        alignItems: 'center',
                        gap: 1,
                      }}
                    >
                      <Avatar sx={{ width: '34px', height: '34px' }} src={profileImage} />
                      <Typography
                        variant="body1"
                        sx={{
                          textTransform: 'capitalize',
                          whiteSpace: 'nowrap',
                          color: 'grey.primary',
                        }}
                      >
                        {`${firstName} ${lastName}` || '-'}
                      </Typography>
                    </Box>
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
                  <Typography
                    variant="body1"
                    sx={{
                      textAlign: 'center',
                    }}
                  >
                    {accountType === 'Premium' ? '∞' : remainingActions?.totalKisses || 0}
                  </Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Box
                    sx={{
                      backgroundColor: accountType === 'Basic' ? '' : 'primary.lightRed',
                      color: accountType === 'Basic' ? '' : 'primary.main',
                      borderRadius: '6px',
                      py: 1,
                      minWidth: '90px',
                      maxWidth: '90px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      px: 1,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    <Typography
                      variant="body1"
                      sx={{
                        textTransform: 'capitalize',
                      }}
                    >
                      {accountType || '-'}
                    </Typography>
                  </Box>
                </StyledTableCell>
                <StyledTableCell>
                  <Box
                    sx={{
                      backgroundColor: 'success.light',
                      color: 'success.main',
                      borderRadius: '6px',
                      py: 1,
                      px: 1,
                      minWidth: '90px',
                      maxWidth: '90px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography
                      variant="body1"
                      sx={{
                        textTransform: 'capitalize',
                      }}
                    >
                      {isActive?.toString() === 'true' && 'Active'}
                    </Typography>
                  </Box>
                </StyledTableCell>
                <StyledTableCell sx={{ p: '5px 0px 0px 10px' }}>
                  <Link to={`/users/user-details/${_id}`}>
                    <Iconify
                      icon="solar:eye-bold"
                      width="24px"
                      color="common.white"
                      sx={{ backgroundColor: 'primary.main', p: 0.5, borderRadius: '4px' }}
                    />
                  </Link>
                </StyledTableCell>
              </TableRow>
            )}
          />
        </Box>
      </Stack>
    </DashboardContent>
  );
};

export default UsersPage;
