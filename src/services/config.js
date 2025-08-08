//Entry point for configuration settings in the application
// This file exports configuration settings for authentication and other services
// Importing environment variables for configuration


const config = {
  authority: import.meta.env.VITE_OIDC_AUTHORITY,
  cognitoDomain: import.meta.env.VITE_COGNITO_DOMAIN,
  clientId: import.meta.env.VITE_CLIENT_ID,
  redirectUri: import.meta.env.VITE_REDIRECT_URI,
  logoutUri: import.meta.env.VITE_LOGOUT_URI,
  appDomain : import.meta.env.VITE_APP_DOMAIN,
  unauthenticatedRoutes: ["/", "/logout-callback", "/welcome"], //not used
};

export default config;