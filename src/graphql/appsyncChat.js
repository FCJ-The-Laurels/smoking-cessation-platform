import { gql } from '@apollo/client';

export const GET_MY_CONVERSATIONS = gql`
  query GetMyConversations {
    getMyConversations {
      conversationId
      customerId
      coachId
      customerName
      coachName
      lastMessageAt
      lastMessageText
      unreadCountCustomer
      unreadCountCoach
      status
      createdAt
    }
  }
`;

export const GET_MESSAGES = gql`
  query GetMessages($conversationId: ID!, $limit: Int, $nextToken: String) {
    getMessages(conversationId: $conversationId, limit: $limit, nextToken: $nextToken) {
      messages {
        messageId
        conversationId
        senderId
        senderRole
        senderName
        text
        timestamp
        readAt
      }
      nextToken
    }
  }
`;

export const SEND_MESSAGE = gql`
  mutation SendMessage($input: SendMessageInput!) {
    sendMessage(input: $input) {
      messageId
      conversationId
      senderId
      senderRole
      senderName
      text
      timestamp
    }
  }
`;

export const MARK_AS_READ = gql`
  mutation MarkAsRead($conversationId: ID!) {
    markAsRead(conversationId: $conversationId) {
      conversationId
      unreadCountCustomer
      unreadCountCoach
    }
  }
`;

export const ON_MESSAGE_SENT = gql`
  subscription OnMessageSent($conversationId: ID!) {
    onMessageSent(conversationId: $conversationId) {
      messageId
      conversationId
      senderId
      senderRole
      senderName
      text
      timestamp
    }
  }
`;

// NOTE: Check AppSync schema for exact field names in CreateConversationInput
// Common variants: coachId, coachSub, targetCoachId
export const CREATE_CONVERSATION = gql`
  mutation CreateConversation($input: CreateConversationInput!) {
    createConversation(input: $input) {
      conversationId
      customerId
      coachId
      customerName
      coachName
      status
      createdAt
    }
  }
`;

