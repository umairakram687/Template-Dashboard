// Make custom hook for stats here
import { useQuery } from '@tanstack/react-query';
import { getRecentPurchase } from 'src/api/services/dashboard';

export const UseGetRecentPurchase = (page: number, searchTerm?:string) =>
  useQuery({

    queryKey: ['stats',page,searchTerm],

    queryFn: () => getRecentPurchase(page,searchTerm),
  });
