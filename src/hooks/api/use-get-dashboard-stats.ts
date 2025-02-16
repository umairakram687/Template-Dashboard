import { useQuery } from '@tanstack/react-query';
import { getDashboardStats } from 'src/api/services/dashboard';
import { DashboardStats } from 'src/types';

export const useGetDashboardStats = () =>
  useQuery<DashboardStats>({
    queryKey: ['dashboard-stats'],
    queryFn: getDashboardStats,
  });
