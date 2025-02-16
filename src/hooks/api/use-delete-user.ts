/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteUser } from 'src/api/services/dashboard';
import { DeleteUserType } from 'src/types';
import { notify } from 'src/utils/toaster';

export const useDeleteUser = () => {
  const QueryClient = useQueryClient();
  const queryData = useMutation({
    mutationFn: (vars: DeleteUserType) => deleteUser(vars),
    onSuccess: (result: any) => {
      if (result.success === true) {
        QueryClient.invalidateQueries({
          queryKey: ['all-users', 'dashboard-AllReport'],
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









