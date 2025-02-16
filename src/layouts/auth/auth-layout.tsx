/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { ReactNode } from 'react';
import { Box } from '@mui/material';
import AuthImage from '../../../public/assets/background/auth-bg-3.png';
import Logo from '../../../public/assets/icons/logo/logo.svg';

const Authlayout = ({ children }: { children: ReactNode }) => (
  <Box
    height="100vh"
    sx={{
      width: '100%',
      display: 'flex',
     padding:0,
  
      flexDirection: { xs: 'column', sm: 'column', md: 'column', lg: 'row' },
      alignItems: { xs: 'center', sm: 'center', md: 'initial' },
      backgroundColor: 'common.white',
    }}
  >
    <Box sx={{ width: { md: '100%', lg: '49%' }, display: 'flex',}}>
      <Box
        component="img"
        src={AuthImage}
        sx={{ objectFit: 'fill', height: '100%', width: '100%' }}
      />
    </Box>
    <Box
      sx={{ width: { lg: '54%', xs: '90%', sm: '90%', md: '100%' } }}
      justifyContent="center"
      alignItems="center"
      display="flex"
    >
      <Box sx={{ width: { lg: '490px', sm: '340px', xs:'340px' }, paddingY: '70px' }}>
        <Box paddingY="40px" justifyContent="center" alignItems="center" display="flex">
          <Box
            component="img"
            src={Logo}
            sx={{ width: { lg: '30%', md: '40%', sm: '40%', xs: '40%' } }}
          />
        </Box>
        <Box>{children}</Box>
      </Box>
    </Box>
  </Box>
);

export default Authlayout;
