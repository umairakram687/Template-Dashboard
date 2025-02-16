/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-constant-binary-expression */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */

import Typography from '@mui/material/Typography';

import { Box, TableRow, Stack, Avatar } from '@mui/material';

import Header from 'src/layouts/components/header';
import { DashboardContent } from 'src/layouts/dashboard';
import { Iconify } from 'src/components/iconify';
import DataTable from 'src/routes/components/data-table';
import { fDate } from 'src/utils/format-time';
import StyledTableCell from 'src/routes/components/data-table/TableCell';
import { Link } from 'react-router-dom';
import { AnalyticsWidgetSummary } from '../analytics-widget-summary';
import { AnalyticsWebsiteVisits } from './analytics-website-visits';
import { UseGetRecentPurchase } from 'src/hooks/api/use-get-recent-purchase';
import { useGetDashboardStats } from 'src/hooks/api/use-get-dashboard-stats';
import { useEffect } from 'react';


export function Dashboard() {
  const { data: dashboardData } = useGetDashboardStats();
  // const limit = 10;
  const { data: recentPurchaseData, isLoading } = UseGetRecentPurchase(1);

  const RecentPurchaseData = {
    columnsRows: [
      { id: 'name', label: 'Name' },
      { id: 'email', label: 'Email' },
      { id: 'date', label: 'Date' },
      { id: 'type', label: 'Package' },
    ],
    tableRows: recentPurchaseData?.data,
  };

  return (
    <DashboardContent>
      <Stack spacing={2}>
        <Header title="Dashboard" subTitle="Welcome to your SOS dashboard." />
        <Stack spacing={2.25} sx={{ width: { lg: '94%', xs: '100%', py: 2 } }}>
          <Box>
            <Stack spacing={4}>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: {lg: 'nowrap', md:'wrap', xs:'wrap'},
                  gap: {
                    xs: 2,
                    sm:2,
                    md:2,
                    lg:0
                  },
                  justifyContent: 'space-between',
                  padding: 0,
                  margin: 0,
                  width: '100%',
                }}
              >
                {/* Total Users */}
                <Box flexBasis={{ xs: '100%', sm: '48%', md: '48%', lg: '24%', xl: '24%' }}>
                  <AnalyticsWidgetSummary
                    title="Total Users"
                    icon={<img alt="icon" src="/assets/icons/dashboard/icon-1.png" width="100%" />}
                    total={dashboardData?.totalUsers}
                    color="primary"
                  />
                </Box>
                {/* Premium Users */}
                <Box flexBasis={{ xs: '100%', sm: '48%', md: '48%', lg: '24%', xl: '24%' }}>
                  <AnalyticsWidgetSummary
                    title="Premium Users"
                    total={dashboardData?.premiumUsers}
                    color="info"
                    icon={<img alt="icon" src="/assets/icons/dashboard/icon-2.png" width="100%" />}
                  />
                </Box>
                {/* Free Users */}
                <Box flexBasis={{ xs: '100%', sm: '48%', md: '48%', lg: '24%', xl: '24%' }}>
                  <AnalyticsWidgetSummary
                    title="Free Users"
                    total={dashboardData?.freeUsers}
                    color="warning"
                    icon={<img alt="icon" src="/assets/icons/dashboard/icon-3.png" width="100%" />}
                  />
                </Box>
                {/* Total Earnings */}
                <Box flexBasis={{ xs: '100%', sm: '48%', md: '48%', lg: '24%', xl: '24%' }}>
                  <AnalyticsWidgetSummary
                    title="Total Earnings"
                    percent={3.6}
                    total={dashboardData?.totalEarning}
                    color="success"
                    icon={<img alt="icon" src="/assets/icons/dashboard/icon-4.svg" width="100%" />}
                  />
                </Box>
              </Box>
            </Stack>
          </Box>

          <Box
            display="flex"
            flexDirection={{ xs: 'column', lg: 'row', sm: 'column', md:'row' }}
            padding={0}
            gap={2.25}
          >
            {/* Recent Purchases */}
            <Box
              flex={{ xs: '1 1 100%', sm: '1 1 30%', lg: '2 1 0' }}
              padding="15px 20px"
              sx={{
                backgroundColor: 'common.white',
                border: '1px solid',
                borderRadius: '20px',
                borderColor: 'grey.lighter',
                width: {
                  sm: '100%',
                  xs: '100%',
                  md: '70%',
                  xxl: '60%',
                },
              }}
            >
              <Box paddingBottom={2}>
                <Typography variant="h3" fontWeight={600}>
                  Recent Purchases
                </Typography>
              </Box>
              <Box>
              <DataTable
                columnsData={RecentPurchaseData.columnsRows}
                tableRows={RecentPurchaseData.tableRows?.slice(0, 5)}
                showPagination={false}
                loading={isLoading}
                dashboardPage
                TableBodyRow={({ image, userId, createdAt, planId }) => (
                  <TableRow sx={{ borderBottom: '1px solid #ddd' }}>
                    <StyledTableCell>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'start',
                          alignItems: 'center',
                          gap: 1,
                        }}
                      >
                        <Avatar sx={{ width: '34px', height: '34px' }} src={image} />
                        <Typography variant="body1" sx={{
                          textTransform: 'capitalize'
                        }}>
                          {`${userId?.firstName} ${userId?.lastName}` || '-'}
                        </Typography>
                      </Box>
                    </StyledTableCell>
                    <StyledTableCell>
                      <Typography variant="body1">{userId?.email || '-'} </Typography>
                    </StyledTableCell>
                    <StyledTableCell>
                      <Typography variant="body1">{fDate(createdAt) || '-'}</Typography>
                    </StyledTableCell>
                    <StyledTableCell>

                      <Typography sx={{ color: 'primary.main',textTransform: 'capitalize' }} variant="body1">
                        {planId?.title}

                      </Typography>
                    </StyledTableCell>
                  </TableRow>
                )}
                page={0}
                count={0}
              />
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  py: 1,
                  color: 'primary.main',
                  alignItems: 'center',
                  gap: 0.5,
                }}
              >
                <Link to="/transactions" style={{ textDecoration: 'none' }}>
                  <Typography sx={{ color: 'primary.main' }}>View all</Typography>
                </Link>
                <Iconify icon="ooui:next-ltr" width="20" />
              </Box>
              </Box>
            </Box>

            {/* Earning Report */}
            <Box
              flex={{ xs: '1 1 100%', lg: '1 1 0' }}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                width: {
                  sm: '100%',
                  xs: '100%',
                  md: '35%',
                  xxl: '40%',
                },
              }}
            >
              <AnalyticsWebsiteVisits
                title="Earning Report"
                chart={{
                  categories:
                    dashboardData?.totalEarningsGraphData?.map((item) => item.month.slice(0, 3)) ||
                    [],
                  series: [
                    {
                      name: 'Earnings',
                      data:
                        dashboardData?.totalEarningsGraphData?.map((item) => item.earnings) || [],
                    },
                  ],
                }}
              />
            </Box>
          </Box>
        </Stack>
      </Stack>
    </DashboardContent>
  );
}
