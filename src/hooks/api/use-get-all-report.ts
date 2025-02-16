import { useQuery } from '@tanstack/react-query';
import { getDashboardAllReport } from 'src/api/services/dashboard';

export const useGetAllReport = (page: number,searchTerm?:string) =>
  useQuery({
    queryKey: ['dashboard-AllReport', page,searchTerm],
    queryFn: () => getDashboardAllReport(page,searchTerm),
  });
