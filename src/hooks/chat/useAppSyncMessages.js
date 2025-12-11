import { useEffect, useMemo } from 'react';
import { useMutation, useQuery, useSubscription } from '@apollo/client/react/index.js';
import {
  GET_MESSAGES,
  SEND_MESSAGE,
  MARK_AS_READ,
  ON_MESSAGE_SENT,
} from '../../graphql/appsyncChat';

export function useAppSyncMessages(conversationId) {
  const { data, loading, error, refetch, fetchMore } = useQuery(GET_MESSAGES, {
    variables: { conversationId, limit: 50 },
    skip: !conversationId,
    fetchPolicy: 'cache-and-network',
  });

  const [sendMessageMutation, { loading: sending }] = useMutation(SEND_MESSAGE, {
    onError: (err) => {
      console.error('sendMessage error', err);
    },
  });

  const [markAsReadMutation] = useMutation(MARK_AS_READ, {
    onError: (err) => console.error('markAsRead error', err),
  });

  // Real-time WebSocket subscription for new messages
  useSubscription(ON_MESSAGE_SENT, {
    variables: { conversationId },
    skip: !conversationId,
    onData: ({ data: subData }) => {
      console.log('[Chat] New message via WebSocket:', subData);
      refetch?.();
    },
    onError: (err) => {
      console.error('[Chat] Subscription error:', err);
    },
  });

  useEffect(() => {
    if (conversationId) {
      markAsReadMutation({ variables: { conversationId } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conversationId]);

  const messages = useMemo(
    () => data?.getMessages?.messages || [],
    [data?.getMessages?.messages]
  );

  const loadMore = async () => {
    const nextToken = data?.getMessages?.nextToken;
    if (!nextToken) return;
    await fetchMore({
      variables: {
        nextToken,
      },
    });
  };

  const sendMessage = async (text) => {
    if (!conversationId || !text?.trim()) return;
    try {
      await sendMessageMutation({
        variables: { input: { conversationId, text } },
      });
      // Force immediate refetch after sending
      await refetch?.();
    } catch (err) {
      console.error('[Chat] Send message failed:', err);
      throw err;
    }
  };

  const markAsRead = async () => {
    if (!conversationId) return;
    await markAsReadMutation({ variables: { conversationId } });
  };

  return {
    messages,
    loading,
    error,
    sending,
    sendMessage,
    markAsRead,
    loadMore,
  };
}

export default useAppSyncMessages;

