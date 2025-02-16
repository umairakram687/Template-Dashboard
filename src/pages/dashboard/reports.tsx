import React from 'react';
import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import Reports from 'src/sections/reports/report-view';


// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {`Reports - ${CONFIG.appName}`}</title>
      </Helmet>
      <Reports />
    </>
  );
}
