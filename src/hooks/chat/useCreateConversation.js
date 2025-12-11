import { useMutation } from '@apollo/client/react/index.js';
import { CREATE_CONVERSATION, GET_MY_CONVERSATIONS } from '../../graphql/appsyncChat';
import { useAuth } from '../../contexts/AuthContext';

/**
 * Hook to create a new conversation with a coach
 * 
 * @returns {Object} { createConversation, loading, error }
 */
export function useCreateConversation() {
  const { user } = useAuth();
  
  const [createConversationMutation, { loading, error }] = useMutation(CREATE_CONVERSATION, {
    // Refetch conversations list after creating new one
    refetchQueries: [{ query: GET_MY_CONVERSATIONS }],
    onError: (err) => {
      console.error('Error creating conversation:', err);
    },
  });

  /**
   * Create a new conversation with a coach
   * @param {Object} coach - Coach object with id, name, email
   * @param {string} programId - Optional program ID
   * @returns {Promise<Object>} Created conversation
   */
  const createConversation = async (coach, programId = null) => {
    // Support both object and string (backward compatibility)
    const coachId = typeof coach === 'object' ? coach.id : coach;
    const coachName = typeof coach === 'object' ? (coach.name || coach.fullName || coach.email || 'Coach') : null;
    
    console.log('[useCreateConversation] coachId:', coachId);
    console.log('[useCreateConversation] coachName:', coachName);
    console.log('[useCreateConversation] customerId (user.sub):', user?.sub);
    
    if (!coachId) {
      throw new Error('Coach ID is required');
    }
    
    if (!user?.sub) {
      throw new Error('User not authenticated');
    }

    // Get customer name from user object
    const customerName = user.name || user.email || 'Khach hang';

    const variables = { 
      input: { 
        coachId: coachId,
        customerId: user.sub,
        programId: programId,
        customerName: customerName,
        coachName: coachName,
      } 
    };
    console.log('[useCreateConversation] variables:', JSON.stringify(variables));

    const result = await createConversationMutation({ variables });
    console.log('[useCreateConversation] result:', result);

    return result.data?.createConversation;
  };

  return {
    createConversation,
    loading,
    error,
  };
}

export default useCreateConversation;

