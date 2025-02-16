import React from 'react';
import { Helmet } from 'react-helmet-async';
import { CONFIG } from 'src/config-global';
import { ForgetPasswordView } from 'src/sections/auth/forget-password-view';

// ----------------------------------------------------------------------

export default function Page() {

  return (
    <>
      <Helmet>
        <title> {`Forget Password - ${CONFIG.appName}`}</title>
      </Helmet>

      <ForgetPasswordView />
    </>
  );
}
