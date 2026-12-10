
import {
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import {
  fetchUsers,
  fetchUser,
  createUser,
} from '../api/users.js';

export const useUsers = () =>
  useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

export const useUser = (id) =>
  useQuery({
    queryKey: ['users', id],
    queryFn: () => fetchUser(id),
    enabled: !!id,
  });

export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,

    onSuccess: (createdUser) => {
      queryClient.setQueryData(['users'], (oldUsers = []) => [
        ...oldUsers,
        createdUser,
      ]);
    },
  });
};
