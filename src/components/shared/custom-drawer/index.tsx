/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-wrapper-object-types */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import {
  Box,
  Drawer,
  IconButton,
  Typography,
  LinearProgress,
  linearProgressClasses,
} from '@mui/material';
import { FC } from 'react';
import { Iconify } from 'src/components/iconify';
import { UseGetUserById } from 'src/hooks/api/use-get-user-by-id';
import { useQueryClient } from '@tanstack/react-query';
import { varAlpha } from 'src/theme/styles';
import { DrawerProps } from 'src/types';


export const DrawerModel: FC<DrawerProps> = ({ userId, isDrawerOpen, title, setIsDrawerOpen }) => {
  const { data: reportData, isLoading } = UseGetUserById(userId ?? '');
  const data = reportData?.data?.reports;
  const QueryClient = useQueryClient();

  const handleClose = () => {
    setIsDrawerOpen?.(false);
    QueryClient.invalidateQueries({
      queryKey: ['dashboard-AllReport'],
    });
  };

  return (
    <Drawer
      open={Boolean(isDrawerOpen)}
      onClose={handleClose}
      anchor="right"
      sx={{
        zIndex: 1300,
        '& .MuiDrawer-paper': {
          width: { sm: '100%', lg: '31%', md: '40%', xs: '100%' },
        },
        '& .MuiModal-backdrop': {
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
        },
      }}
    >
      <Box padding="10px 20px">
        <Box
          sx={{
            backgroundColor: 'transparent',
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <IconButton onClick={handleClose}>
            <Iconify icon="icon-park-solid:close-one" color="primary.main" width="26px" />
          </IconButton>
        </Box>

        <Typography
          variant="h1"
          sx={{
            color: 'common.black',
            fontWeight: '600',
            p: { xs: '0px 0px ', sm: '0px 0px 10px 0px', md: '0px 0px 10px 0px' },
          }}
        >
          {title}
        </Typography>

        <>
          {isLoading ? (
            <Box
              display="flex"
              justifyItems="center"
              alignItems="center"
              justifyContent="center"
              sx={{ py: '200px' }}
            >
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
            <>
              {data?.map((item: any) => (
                <Box sx={{ padding: { sm: '0px 0px', xs: '10px 0px' } }} key={item?._id}>
                  <Box
                    display="flex"
                    flexDirection="column"
                    sx={{
                      border: '1px solid',
                      borderColor: 'grey.dark-fade',
                      borderRadius: '8px',
                      padding: { sm: '0px 20px', xs: '0px 10px' },
                      marginBottom: '20px',
                      backgroundColor: item.isRead ? '' : 'primary.lightRed',
                    }}
                  >
                    {/* Reported By */}
                    <Box
                      sx={{
                        borderBottom: '1px solid',
                        borderColor: 'grey.dark-fade',
                        padding: '20px 0px',
                        width: '100%',
                        whiteSpace: 'wrap',
                      }}
                    >
                      <Box display="flex" gap={2}>
                        <Typography
                          variant="body1"
                          sx={{ color: 'common.black', fontWeight: '600' }}
                        >
                          Reported by
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{ color: 'grey.primary', fontWeight: '200' }}
                        >
                          {item?.reporterDetails?.firstName ?? '-'}{' '}
                          {item?.reporterDetails?.lastName ?? '-'}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Email */}
                    <Box
                      sx={{
                        borderBottom: '1px solid',
                        borderColor: 'grey.dark-fade',
                        padding: '20px 0px',
                        width: '100%',
                      }}
                    >
                      <Box display="flex" gap={7.4}>
                        <Typography
                          variant="body1"
                          sx={{ color: 'common.black', fontWeight: '600' }}
                        >
                          Email
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{ color: 'grey.primary', fontWeight: '200' }}
                        >
                          {item?.reporterDetails?.email ?? '-'}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Reason */}
                    <Box
                      sx={{
                        borderBottom: '1px solid',
                        borderColor: 'grey.dark-fade',
                        padding: '20px 0px',
                        width: '100%',
                      }}
                    >
                      <Box display="flex" gap={6}>
                        <Typography
                          variant="body1"
                          sx={{ color: 'common.black', fontWeight: '600' }}
                        >
                          Reason
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{
                            color: 'grey.primary',
                            fontWeight: '200',
                            width: '100%',
                            minWidth: '200px',
                            wordBreak: 'break-word',
                          }}
                        >
                          {item?.reason ?? '-'}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Comment */}
                    <Box
                      sx={{
                        padding: '20px 0px',
                        width: '100%',
                      }}
                    >
                      <Box display="flex" gap={4}>
                        <Typography
                          variant="body1"
                          sx={{ color: 'common.black', fontWeight: '600' }}
                        >
                          Comment
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{ color: 'grey.primary', fontWeight: '200' }}
                        >
                          {item?.title ?? '-'}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              ))}
            </>
          )}
        </>
      </Box>
    </Drawer>
  );
};
