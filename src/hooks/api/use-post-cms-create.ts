/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postCmsCreate } from 'src/api/services/dashboard';
import { cmsRequestTypes, responseType } from 'src/types';
import { notify } from 'src/utils/toaster';

export const usePostcmsCreate = () => {
  const QueryClient = useQueryClient();
  const queryData = useMutation({
    mutationFn: (vars: cmsRequestTypes) => postCmsCreate(vars),
    onSuccess: (result: responseType) => {
      if (result.success) {
        QueryClient.invalidateQueries({
          queryKey: ['cms-get-all'],
        });
        notify('success', result?.message);
      } else {
        notify('error', result?.message);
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

  return queryData;
};
