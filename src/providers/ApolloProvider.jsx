import React from 'react';
import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloLink,
} from '@apollo/client/index.js';
import { ApolloProvider as Provider } from '@apollo/client/react/index.js';
import { setContext } from '@apollo/client/link/context/index.js';
import { createSubscriptionHandshakeLink } from 'aws-appsync-subscription-link';
import { appsyncConfig } from '../config/appsync.config';
import authService from '../service/auth-service';

function createApolloClient() {
  const httpLink = new HttpLink({
    uri: appsyncConfig.graphqlEndpoint,
  });

  const authLink = setContext(async (_, { headers }) => {
    const token = authService.getIdToken?.();
    return {
      headers: {
        ...headers,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    };
  });

  // AppSync subscription link for real-time WebSocket
  const subscriptionLink = createSubscriptionHandshakeLink({
    url: appsyncConfig.graphqlEndpoint,
    region: appsyncConfig.region,
    auth: {
      type: 'AMAZON_COGNITO_USER_POOLS',
      jwtToken: () => authService.getIdToken?.() || '',
    },
  });

  // Combine: subscriptions go through WebSocket, queries/mutations go through HTTP
  const link = ApolloLink.from([
    authLink,
    ApolloLink.split(
      (operation) => {
        const definition = operation.query.definitions[0];
        return (
          definition.kind === 'OperationDefinition' &&
          definition.operation === 'subscription'
        );
      },
      subscriptionLink,
      httpLink
    ),
  ]);

  return new ApolloClient({
    link,
    cache: new InMemoryCache(),
  });
}

const client = createApolloClient();

export function ApolloAppProvider({ children }) {
  return <Provider client={client}>{children}</Provider>;
}

export default ApolloAppProvider;

