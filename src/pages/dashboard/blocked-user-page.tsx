import React from 'react';
import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import BlockedUsers from 'src/sections/blocked-users/BlockedUsers';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {`Blocked Users - ${CONFIG.appName}`}</title>
      </Helmet>
      <BlockedUsers />
    </>
  );
}
