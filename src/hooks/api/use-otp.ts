/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { authActiveEmail } from 'src/api/services/auth';
import { setUserInfo } from 'src/redux/auth-slice';

import { ForgetRequestTypes, ResponseTypes } from 'src/types';
import { notify } from 'src/utils/toaster';

export const useOTP = () => {
  const dispatch = useDispatch();
  const mutate = useMutation({
    mutationFn: (vars: ForgetRequestTypes) => authActiveEmail(vars),
    onSuccess: (result: ResponseTypes) => {
      if (result?.success) {
        notify('success', result.message);
        dispatch(
          setUserInfo({
            token: result?.token,
          })
        );
      }
    },
    onError: (error: any) => {
      const errorMessage =
        error?.message || error?.response?.data?.message || 'Something went wrong';
      if (errorMessage) {
        notify('error', errorMessage);
      } else {
        notify('error', 'Something went wrong');
      }
    },
  });
  return mutate;
};
