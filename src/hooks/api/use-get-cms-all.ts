import { useQuery } from '@tanstack/react-query';
import { getCmsAll } from 'src/api/services/dashboard';

import { CmsModelTypes } from 'src/types';

export const useGetcmsAll = (vars: CmsModelTypes) => {
  const { data, isLoading } = useQuery({
    queryKey: ['cms-get-all', vars.modelName, vars.page],
    queryFn: () => getCmsAll(vars),
  });
  return { data, isLoading };
};
