// Cognito configuration từ environment variables
export const cognitoConfig = {
  userPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID || '',
  userPoolWebClientId: import.meta.env.VITE_COGNITO_CLIENT_ID || '',
  region: import.meta.env.VITE_COGNITO_REGION || 'ap-southeast-1',
};

// Validation
if (!cognitoConfig.userPoolId || !cognitoConfig.userPoolWebClientId) {
  console.error(
    '⚠️Missing Cognito configuration. Please check your .env file.\n' +
    'Required variables:\n' +
    '- VITE_COGNITO_USER_POOL_ID\n' +
    '- VITE_COGNITO_CLIENT_ID'
  );
}

// Export for debugging (chỉ trong development)
if (import.meta.env.VITE_DEBUG_MODE === 'true') {
  console.log(' Cognito Config:', {
    userPoolId: cognitoConfig.userPoolId,
    region: cognitoConfig.region,
    clientId: cognitoConfig.userPoolWebClientId ? '***' + cognitoConfig.userPoolWebClientId.slice(-4) : 'missing',
  });
}
