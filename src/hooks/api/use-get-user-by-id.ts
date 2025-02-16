import { useQuery } from '@tanstack/react-query';
import { getUserById } from 'src/api/services/dashboard';

export const UseGetUserById = (userId: string) => 
   useQuery({
    queryKey: ['user', userId],
    queryFn: () => getUserById(userId),
    staleTime: 1000,
  });
  
