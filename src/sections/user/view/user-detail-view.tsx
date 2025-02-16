/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { useState } from 'react';
import { IconButton, LinearProgress, linearProgressClasses, Skeleton, Stack } from '@mui/material';
import Header from 'src/layouts/components/header';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { DashboardContent } from 'src/layouts/dashboard';
import { Iconify } from 'src/components/iconify';
import { UserPersonalCard } from '../user-personal';
import { UserProfile } from '../user-profile';

import { AccountsDetails } from './account-details';
import { DrawerModel } from '../../../components/shared/custom-drawer/index';
import DeleteDialog from 'src/components/shared/custom-delete-dialog';
import { useLocation, useParams } from 'react-router-dom';
import { UseGetUserById } from 'src/hooks/api/use-get-user-by-id';
import BlocKDialog from 'src/components/shared/custom-block-dialog';
import { UserSlider } from './user-slider';
import { ImagesCard } from '../images-card';
import { varAlpha } from 'src/theme/styles';

// ----------------------------------------------------------------------

export function UserDetailView() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isBlockButton, setIsBlockButton] = useState(false);
  const [isDeleteButton, setIsDeleteButton] = useState(false);
  const [isSlider, setIsSlider] = useState(false);
  const location = useLocation();
  const buttonName = location.pathname.includes('/blocked-users') ? 'unblock' : 'block';
  const [buttonTitle, setButtonTitle] = useState(buttonName);
  const handleDrawer = () => {
    setIsDrawerOpen(true);
  };

  const { id: userId } = useParams();
  const { data, isLoading } = UseGetUserById(userId ?? '');
  return (
    <DashboardContent>
      <Header title="User Details" subTitle="View complete details of this user." icon />
      {isLoading ? (
        <Box display="flex" alignItems="center" justifyContent="center" flex="1 1 auto">
          <LinearProgress
            sx={{
              width: 1,
              maxWidth: 320,
              bgcolor: (theme) => varAlpha(theme.vars.palette.text.primaryChannel, 0.16),
              [`& .${linearProgressClasses.bar}`]: { bgcolor: 'primary.main' },
            }}
          />
        </Box>
      ) : (
        <Box
          sx={{
            width: { lg: '96%', sm: '100%' },
            display: { md: 'flex', xs: 'flex-col' },
            gap: { lg: '0px', md: '20px' },
          }}
        >
          <Box sx={{ width: { xxl: '60%', xl: '50%', lg: '50%', md: '60%', xs: '100%' } }}>
            <Stack sx={{ padding: '20px 0px' }} gap="20px">
              <UserPersonalCard data={data?.data} />
              <UserProfile data={data?.data} />
            </Stack>
          </Box>
          <Box sx={{ width: { xxl: '40%', xl: '50%', lg: '50%', md: '40%', xs: '100%' } }}>
            <Stack sx={{ padding: { lg: '20px 20px', sm: '20px 0px' } }} gap="20px">
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { lg: 'column', md: 'column', sm: 'row', xs: 'column' },
                }}
                gap="20px"
              >
                <Box
                  sx={{
                    width: {
                      md: '100%',
                      sm: '50%',
                    },
                  }}
                >
                  <ImagesCard setIsSlider={setIsSlider} data={data?.data} />
                </Box>
                <Box
                  sx={{
                    width: {
                      md: '100%',
                      sm: '50%',
                    },
                  }}
                >
                  <AccountsDetails data={data?.data} />
                </Box>
              </Box>
              <Box
                component="div"
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  backgroundColor: 'primary.lighter',
                  padding: '10px 20px',
                  border: '1px solid',
                  alignItems: 'center',
                  borderColor: 'primary.main',
                  borderRadius: '14px',
                }}
              >
                <Box sx={{ display: 'flex', gap: '10px' }}>
                  <Typography variant="h2" sx={{ color: 'primary.main', fontWeight: '600' }}>
                    Total Reports on this profile: {data?.data?.reportsCount ?? '-'}
                  </Typography>
                </Box>
                <Box
                  component="button"
                  sx={{ backgroundColor: 'transparent', border: 0 }}
                  onClick={handleDrawer}
                >
                  <IconButton
                    edge="end"
                    sx={{
                      display: data?.data?.reportsCount === 0 ? 'none' : '',
                    }}
                  >
                    <Iconify color="black" icon="flowbite:eye-solid" />
                  </IconButton>
                </Box>
              </Box>
              <Box display="flex" justifyContent="space-between" width="100%" gap={2}>
                <Button
                  variant="outlined"
                  onClick={() => setIsDeleteButton(true)}
                  fullWidth
                  sx={{
                    padding: '10px 10px',
                    borderColor: 'grey.primary',
                    color: 'grey.primary',
                    ':hover': {},
                  }}
                >
                  Delete User
                </Button>
                <Button
                  variant="contained"
                  sx={{
                    textTransform: 'capitalize',
                  }}
                  onClick={() => setIsBlockButton(true)}
                  fullWidth
                >
                  {buttonTitle} User
                </Button>
              </Box>
            </Stack>
          </Box>
        </Box>
      )}
      <DrawerModel
        userId={userId}
        title="Report Details"
        isDrawerOpen={data?.data.reports === 0 ? !isDrawerOpen : isDrawerOpen}
        setIsDrawerOpen={() => setIsDrawerOpen(false)}
      />
      {isBlockButton && (
        <BlocKDialog
          setButtonTitle={setButtonTitle}
          buttonTitle={buttonTitle}
          userIds={data?.data._id}
          title={`Are you sure you want to ${buttonTitle} this user?   `}
          open={isBlockButton}
          handleClose={() => setIsBlockButton(false)}
        />
      )}
      {isDeleteButton && (
        <DeleteDialog
          userId={data?.data._id}
          open={isDeleteButton}
          handleClose={() => setIsDeleteButton(false)}
        />
      )}
      {isSlider && <UserSlider isSlider={isSlider} setIsSlider={setIsSlider} data={data?.data} />}
    </DashboardContent>
  );
}

// ----------------------------------------------------------------------
