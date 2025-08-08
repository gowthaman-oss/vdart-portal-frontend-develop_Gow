import config from "./config";

// This module provides authentication services using AWS Cognito
// It includes configuration for Cognito authentication and a logout function

const authService = {
  // Configuration for the Cognito authentication
  // This includes the authority, client ID, redirect URI, response type, and scope
  // These values are typically set in environment variables for security and flexibility
  // Referenced in the main.jsx file to initialize the AuthProvider
  cognitoAuthConfig: {
    authority: config.authority,
    client_id: config.clientId,
    redirect_uri: `${config.appDomain}/dashboard`,
    response_type: "code",
    scope: "email openid phone",
  },

  // Function to handle the logout process
  // It constructs the logout URL using the Cognito domain, client ID, and logout URI
  // This URL is then set as the window location to redirect the user to the logout page
  // This is typically used to log the user out of the application and Cognito
  // Referenced in the Header.jsx file to handle logout actions
  logout: async () => {
    const clientId = config.clientId;
    const logoutUri = `${config.appDomain}/logout-callback`;
    const cognitoDomain = config.cognitoDomain;
    window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(
      logoutUri
    )}`;
  },
};

export default authService;
