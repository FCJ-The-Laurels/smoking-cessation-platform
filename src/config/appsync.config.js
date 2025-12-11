const APPSYNC_API_ID = 'aivtfkhfxrgkxicrozulq2k6pu';
const APPSYNC_REGION = import.meta.env.VITE_APPSYNC_REGION || 'ap-southeast-1';

export const appsyncConfig = {
  graphqlEndpoint:
    import.meta.env.VITE_APPSYNC_ENDPOINT ||
    `https://${APPSYNC_API_ID}.appsync-api.${APPSYNC_REGION}.amazonaws.com/graphql`,
  // AppSync realtime endpoint (for subscriptions)
  realtimeEndpoint:
    import.meta.env.VITE_APPSYNC_REALTIME_ENDPOINT ||
    `wss://${APPSYNC_API_ID}.appsync-realtime-api.${APPSYNC_REGION}.amazonaws.com/graphql`,
  region: APPSYNC_REGION,
  authType: 'AMAZON_COGNITO_USER_POOLS',
};


