import React from 'react';
import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import  CMSPage  from 'src/sections/cms/cms-view';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {`CMS - ${CONFIG.appName}`}</title>
      </Helmet>

      <CMSPage/>
    </>
  );
}
