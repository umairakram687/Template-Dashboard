/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import { authUserProfile } from 'src/api/services/auth';
import { setUserInfo } from 'src/redux/auth-slice';
import { ResponseTypes, UserProfileTypes } from 'src/types';
import { notify } from 'src/utils/toaster';

export const useProfile = () => {
  const { getRememberMe } = useSelector((state: any) => state.authUser);
  const dispatch = useDispatch();

  const mutate = useMutation({
    mutationFn: (vars: UserProfileTypes) => authUserProfile(vars),
    onSuccess: (result: ResponseTypes) => {
      if (result?.success) {
        notify('success', result.message);
        if (getRememberMe === true) {
          localStorage.setItem('token', result?.token);
        } else {
          sessionStorage.setItem('token', result?.token);
        }
        dispatch(setUserInfo(result));
      } else {
        notify('error', 'something went wrong');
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
