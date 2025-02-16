/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AddRemoveBlockUser } from 'src/api/services/dashboard';
import { usePathname, useRouter } from 'src/routes/hooks';
import { BlockResponseTypes, BlockTypes } from 'src/types';
import { notify } from 'src/utils/toaster';

export const useBlockUser = () => {
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const router = useRouter();
  const queryData = useMutation({
    mutationFn: (vars: BlockTypes) => AddRemoveBlockUser(vars),
    onSuccess: (result: BlockResponseTypes) => {
      queryClient.invalidateQueries({ queryKey: ['all-users'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-AllReport'] });
      if (result.success === true) {
        if (pathname.split('/')[1] === 'users') {
          router.push('/users');
        } else if (pathname.split('/')[1] === 'blocked-users') {
          router.push('/blocked-users');
        }
        notify('success', result?.message);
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
  return queryData;
};
