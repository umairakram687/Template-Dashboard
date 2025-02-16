/* eslint-disable react/react-in-jsx-scope */

import { Box, CardContent } from '@mui/material';
import { UserHeading } from 'src/components/shared/user-heading';
import { UserCard } from './user-card';
import { UserProfileCardData, Hobby } from 'src/types';


export const UserProfile = ({ data }: UserProfileCardData) => {
  const hobbiesData = data?.hobbies?.map((item: Hobby) => item.name) || [];
  const hobbies = hobbiesData.join(', ');

  return (
    <Box>
      <UserCard title="Profile Details">
        <CardContent sx={{ padding: '11px 0px 0px 0px ' }}>
          <Box>
            <Box display="flex" gap={2} paddingBottom={1} justifyContent="space-between">
              <Box
                display="flex"
                sx={{
                  flexDirection: { xs: 'column', sm: 'row' },
                  width: '100%',
                  gap: '10px',
                }}
              >
                <Box width="100%">
                  <UserHeading title="Ethnicity" description={data?.ethnicity?.label ?? '-'} bg />
                </Box>
                <Box width="100%">
                  <UserHeading title="Religion" description={data?.religion?.label ?? '-'} bg />
                </Box>
              </Box>
            </Box>
            <Box display="flex" gap={2} paddingBottom={1} justifyContent="space-between">
              <Box
                display="flex"
                sx={{
                  flexDirection: { xs: 'column', sm: 'row' },
                  width: '100%',
                  gap: '10px',
                  whiteSpace: 'wrap',
                  overflowWrap: 'break-word',
                }}
              >
                <Box width={{ lg: '100%', md: '100%', xs: '100%' }}>
                  <UserHeading
                    title="Political Affiliation"
                    description={data?.politicalAffiliation?.label ?? '-'}
                    bg
                  />
                </Box>
                <Box width={{ lg: '100%', md: '100%', xs: '100%' }} sx={{ whiteSpace: 'wrap' }}>
                  <UserHeading
                    title="Annual Income"
                    description={data?.annualIncome?.label ?? '-'}
                    bg
                  />
                </Box>
              </Box>
            </Box>
            <Box display="flex" gap={2} paddingBottom={1} justifyContent="space-between">
              <Box
                display="flex"
                sx={{
                  flexDirection: { xs: 'column', sm: 'row' },
                  width: '100%',
                  gap: '10px',
                }}
              >
                <Box width="100%">
                  <UserHeading title="Body Type" description={data?.bodyType?.label ?? '-'} bg />
                </Box>
                <Box width="100%">
                  <UserHeading title="Education" description={data?.education?.label ?? '-'} bg />
                </Box>
              </Box>
            </Box>
            <Box display="flex" gap={2} paddingBottom={1} justifyContent="space-between">
              <Box
                display="flex"
                sx={{
                  flexDirection: { xs: 'column', sm: 'row' },
                  width: '100%',
                  gap: '10px',
                }}
              >
                <Box width="100%">
                  <UserHeading
                    title="Sexual Orientation"
                    description={data?.sexualOrientation?.label ?? '-'}
                    bg
                  />
                </Box>
                <Box width="100%">
                  <UserHeading title="Additionals" description={data?.alcohol?.label ?? '-'} bg />
                </Box>
              </Box>
            </Box>
 
       
            
            <Box display="flex" gap={2} paddingBottom={1} justifyContent="space-between">
              <Box
                display="flex"
                sx={{
                  flexDirection: { xs: 'column', sm: 'row' },
                  width: '100%',
                  gap: '10px',
                }}
              >
                <Box width="100%">
                  <UserHeading title="Hobbies" description={hobbies.toString() || '-'} bg />
                </Box>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </UserCard>
    </Box>
  );
};
