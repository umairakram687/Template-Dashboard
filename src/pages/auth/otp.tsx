/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { RootState } from 'src/redux/store';
import { CONFIG } from 'src/config-global';
import { useRouter } from 'src/routes/hooks';
import { OTP } from 'src/sections/auth/otp';

// ----------------------------------------------------------------------

export default function Page() {
  const router = useRouter();
  const getforgetEmail = useSelector((state: RootState) => state.PasswordReset.getforgetEmail);

  useEffect(() => {
    if (!getforgetEmail) {
      router.replace('/sign-in');
    }
  }, [getforgetEmail, router]);

  return (
    <>
      <Helmet>
        <title> {`Verify OTP - ${CONFIG.appName}`}</title>
      </Helmet>

      <OTP />
    </>
  );
}
