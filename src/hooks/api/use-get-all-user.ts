import { useQuery } from '@tanstack/react-query';
import { getAllUsers } from 'src/api/services/dashboard';

export const UseGetAllUsers = (page: number, condition: boolean ,searchTerm?: string) => {
  const queryData = useQuery({
    queryKey: ['all-users', page, condition,searchTerm],
    queryFn: () => getAllUsers(page, condition ,searchTerm),
    staleTime: 5000,
    
  });

  return queryData;
};
