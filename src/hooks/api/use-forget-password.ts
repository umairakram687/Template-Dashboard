/* eslint-disable @typescript-eslint/no-explicit-any */

import { useMutation } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { authForgetPassowrd } from 'src/api/services/auth';
import { setForgetEmail } from 'src/redux/forget-email-slice';
import { useRouter } from 'src/routes/hooks';

import { ForgetRequestTypes, ResponseTypes } from 'src/types';
import { notify } from 'src/utils/toaster';

export const useForgetPassword = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const mutate = useMutation({
    mutationFn: (vars: ForgetRequestTypes) => authForgetPassowrd(vars),
    onSuccess: (result: ResponseTypes) => {
      if (result?.success) {
        dispatch(setForgetEmail(result?.data));
        notify('success', result.message);

        const startTime = sessionStorage.getItem('startTime');
        if (!startTime) {
          sessionStorage.setItem('startTime', Date.now().toString());
        }

        router.push('/verify-otp');
      } else {
        notify('error', 'Unexpected response from the server.');
      }
    },
    onError: (error: any) => {
      const errorMessage =
        error?.message || error?.response?.data?.message || 'Something went wrong';
      if (errorMessage) {
        notify('error', errorMessage);
      }
    },
  });
  return mutate;
};
