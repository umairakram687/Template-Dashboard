/* eslint-disable @typescript-eslint/no-wrapper-object-types */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { Box, Card, CardHeader } from '@mui/material';
import { CardTypes } from 'src/types';

export const UserCard = ({ children, title, isTag }: CardTypes) => (
  <Card sx={{ border: '1px solid', borderColor: 'grey.lighter', boxShadow: 'none' }}>
    <Box component="div" padding="15px 20px 15px 20px">
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          borderBottom: '1px solid',
          borderColor: 'grey.lighter',
          paddingBottom: '15px',
          color: 'common.black',
        }}
      >
        <Box>
          <CardHeader
            title={title}
            sx={{
              padding: '0',
            }}
          />
        </Box>
        <Box>
          {isTag && (
            <Box
              sx={{
                backgroundColor: '#FEF2F2',
                fontSize: '14px',
                fontWeight: '400',
                lineHeight: '17px',
                color: '#D50133',
                borderRadius: '10px',
                padding: '6px 14px',
              }}
            >
              Blocked
            </Box>
          )}
        </Box>
      </Box>
      {children}
    </Box>
  </Card>
);
