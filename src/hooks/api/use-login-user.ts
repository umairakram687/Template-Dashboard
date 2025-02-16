/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { authLoginUser } from 'src/api/services/auth';
import { setAuthUser, setUserInfo } from 'src/redux/auth-slice';
import { LoginRequestTypes, ResponseTypes } from 'src/types';
import { notify } from 'src/utils/toaster';

export const useLoginUser = () => {
  const dispatch = useDispatch();

  const mutate = useMutation({
    mutationFn: (vars: LoginRequestTypes) => authLoginUser(vars),
    onSuccess: (result: ResponseTypes) => {
      if (result.success) {
        notify('success', result?.message);
        const localtoken = localStorage.getItem('token');
        const sessionToken = sessionStorage.getItem('token');
        if (sessionToken || localtoken) {
          dispatch(setAuthUser(true));
          dispatch(setUserInfo(result));
        }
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
