/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteCmsModel } from 'src/api/services/dashboard';
import {  DeleteCmsTypes} from 'src/types';
import { notify } from 'src/utils/toaster';

export const useDeleteCms = () =>{
  const QueryClient = useQueryClient();
  const queryData = useMutation({
    mutationFn: (vars: DeleteCmsTypes) => deleteCmsModel(vars),
    onSuccess: (result: any) => {
      if (result.success === true) {
        QueryClient.invalidateQueries({
          queryKey: ['cms-get-all'],
        });
        notify('success', result?.message);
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
}