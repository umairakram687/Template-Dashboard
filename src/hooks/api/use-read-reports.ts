/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation } from '@tanstack/react-query';
import { viewReports } from 'src/api/services/dashboard';

export const useReadReports = () => {
  const mutate = useMutation({
    mutationFn: (vars: string) => viewReports(vars),
   
  });
  return mutate;
};

