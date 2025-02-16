/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/react-in-jsx-scope */

import { Box, CardContent, CardHeader, Typography } from '@mui/material';
import { UserHeading } from 'src/components/shared/user-heading';
import { UserCard } from './user-card';
import { UserPersonalCardData } from 'src/types';
import { fDate } from 'src/utils/format-time';
import { differenceInYears } from 'date-fns';

export const UserPersonalCard = ({ data }: UserPersonalCardData) => {
  function calculateAge(): string | number {
    if (!data?.birthDate) {
      return '-';
    }
    const dateOfBirth = new Date(data.birthDate);
    if (Number.isNaN(dateOfBirth.getTime())) {
      return '-';
    }

    const age = differenceInYears(new Date(), dateOfBirth);
    return age;
  }

  return (
    <Box>
      <UserCard title="Personal Details" isTag={!data?.isActive}>
        <CardContent sx={{ padding: '11px 0px' }}>
          <Typography
            variant="h3"
            py={1.3}
            px={2}
            borderRadius={1}
            sx={{
              backgroundColor: 'grey.primary',
              color: 'common.white',
              letterSpacing: '1px',
              textTransform: 'capitalize',
            }}
          >
            {data?.firstName ? data.firstName : '-'} {data?.lastName ? data.lastName : '-'}
          </Typography>
          <Box>
            <Box display="flex" padding=" 10px 0px ">
              <Box width="50%">
                <UserHeading title="Gender:" description={data?.gender || '-'} />
              </Box>
              <Box width="50%">
                <UserHeading title="Email:" description={data?.email || '-'} />
              </Box>
            </Box>
            <Box display="flex" padding=" 10px 0px ">
              <Box width="50%">
                <UserHeading title="DOB:" description={fDate(data?.birthDate) || '-'} />
              </Box>
              <Box width="50%" display="flex" justifyContent="space-between">
                <UserHeading title="Age:" description={String(calculateAge()) || '-'} />
              </Box>
            </Box>
          </Box>
          <Box>
            <CardHeader
              sx={{
                padding: '0',
                borderBottom: '1px solid',
                borderColor: 'grey.lighter',
                paddingBottom: '15px',
                color: 'common.black',
              }}
            />
            <Box>
              <Box display="flex" padding=" 10px 0px ">
                <Box>
                  <UserHeading title="Bio:" description={data?.bio || '-'} />
                </Box>
              </Box>
              <Box display="flex" padding=" 10px 0px ">
                <Box>
                  <UserHeading title="Description:" description={data?.about || '-'} />
                </Box>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </UserCard>
    </Box>
  );
};
