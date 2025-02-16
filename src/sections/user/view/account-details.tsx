/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { Box, CardContent } from '@mui/material';
import { UserHeading } from 'src/components/shared/user-heading';
import { UserCard } from '../user-card';

import { fDate } from 'src/utils/format-time';
import { AccountDetailsCardData } from 'src/types';

export const AccountsDetails = ({ data }: AccountDetailsCardData) => (
  <Box>
    <UserCard title="Account Details">
      <CardContent sx={{ padding: '15px 0px' }}>
        <Box
          width="100%"
          sx={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: { lg: '20px', sm: '10px' },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: { lg: 'row', sm: 'column', xs: 'column' },
              paddingTop: { lg: '10px', sm: '0px' },
              gap: { lg: '10px', xs: '10px' },
            }}
          >
            <Box sx={{ width: { lg: '33.3%', sm: '100%', paddingX: '30px' } }}>
              <UserHeading
                title="Remaining Kisses"
                description={data?.remainingActions?.totalKisses ?? 0}
              />
            </Box>
            <Box sx={{ width: { lg: '33.3%', sm: '100%' }, textTransform: 'capitalize' }}>
              <UserHeading title="Account Type" description={data?.accountType ?? '-'} />
            </Box>
            <Box sx={{ width: { lg: '33.3%', sm: '100%' } }}>
              <UserHeading
                title="Start Date"
                description={fDate(data?.purchasePlan?.startDate) ?? '-'}
              />
            </Box>
            <Box sx={{ width: { lg: '33.3%', sm: '100%' } }}>
              <UserHeading
                title="Renews On"
                description={fDate(data?.purchasePlan?.endDate) ?? '-'}
              />
            </Box>
          </Box>
        </Box>
      </CardContent>
    </UserCard>
  </Box>
);
