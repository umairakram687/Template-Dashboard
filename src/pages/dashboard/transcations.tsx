import React from 'react';
import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { TransactionsView } from 'src/sections/transactions';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {`Transactions - ${CONFIG.appName}`}</title>
      </Helmet>

      <TransactionsView />
    </>
  );
}
