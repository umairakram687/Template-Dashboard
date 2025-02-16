/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation } from '@tanstack/react-query';
import { authRestPassword } from 'src/api/services/auth';
import { ResetPasswordTypes, ResponseTypes } from 'src/types';
import { notify } from 'src/utils/toaster';

export const useResetPassword = () => {
  const mutate = useMutation({
    mutationFn: (vars: ResetPasswordTypes) => authRestPassword(vars),
    onSuccess: (result: ResponseTypes) => {
      if (result?.success) {
        notify('success', result.message);
      } else {
        notify('error', 'something went wrong.');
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
