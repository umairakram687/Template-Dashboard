/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation } from '@tanstack/react-query';
import { authResendOTP } from 'src/api/services/auth';

import { ForgetRequestTypes, ResponseTypes } from 'src/types';
import { notify } from 'src/utils/toaster';

export const useResendEmailOTP = () => {
  const mutate = useMutation({
    mutationFn: (vars: ForgetRequestTypes) => authResendOTP(vars),
    onSuccess: (result: ResponseTypes) => {

      if (result?.success) {
        notify('success', result.message);
      }
    },
    onError: (error: any) => {
      const errorMessage = error?.message || error?.response?.data?.message || 'Something went wrong';
      if (errorMessage) {
        notify('error', errorMessage);
      } else {
        notify('error', 'Something went wrong');
      }
    }
  });
  return mutate;
};
