import { useQuery } from '@apollo/client/react/index.js';
import { GET_MY_CONVERSATIONS } from '../../graphql/appsyncChat';

export function useAppSyncConversations() {
  const { data, loading, error, refetch } = useQuery(GET_MY_CONVERSATIONS, {
    fetchPolicy: 'cache-and-network',
  });

  return {
    conversations: data?.getMyConversations || [],
    loading,
    error,
    refetch,
  };
}

export default useAppSyncConversations;

