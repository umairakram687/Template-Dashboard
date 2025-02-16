import React from 'react';
import { Helmet } from 'react-helmet-async';
import { CONFIG } from 'src/config-global';
import  {Security}  from 'src/sections/security/security-view';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {`Security - ${CONFIG.appName}`}</title>
      </Helmet>
      <Security />
    </>
  );
}
