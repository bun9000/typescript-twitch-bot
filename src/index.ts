import { RefreshingAuthProvider } from '@twurple/auth';
import { ApiClient } from '@twurple/api';
import { ChatClient } from '@twurple/chat';
import { config } from './config.js';

async function main() {
  console.log('Twitch Bot Starting...');

  // Initialize the RefreshingAuthProvider
  const authProvider = new RefreshingAuthProvider({
    clientId: config.twitch.clientId,
    clientSecret: config.twitch.clientSecret,
  });

  // Add user with tokens if available
  if (config.twitch.refreshToken && config.twitch.accessToken) {
    // Add the bot user with existing tokens
    // Using bot username as userId, or a default identifier
    const userId = config.bot.username || 'bot_user';

    authProvider.addUser(userId, {
      accessToken: config.twitch.accessToken,
      refreshToken: config.twitch.refreshToken,
      expiresIn: 0, // Set to 0 to force immediate refresh and validation
      obtainmentTimestamp: Date.now()
    }, ['chat:read', 'chat:edit']);

    // Set up token refresh persistence (logs for now, implement DB storage in production)
    authProvider.onRefresh(async (userId, newTokenData) => {
      console.log(`Token refreshed for user ${userId}`);
      console.log('New access token:', newTokenData.accessToken);
      console.log('New refresh token:', newTokenData.refreshToken);
      // TODO: In production, save these tokens to a database
      // For development, you might want to manually update your .env file
    });
  } else {
    console.warn('No refresh token provided. Bot will run with limited functionality.');
    console.warn('To get tokens, implement OAuth flow or use Twitch CLI for development.');
  }

  // Initialize API client (keeping for future use)
  const _apiClient = new ApiClient({ authProvider });

  // Initialize and connect the chat client
  const chatClient = new ChatClient({
    authProvider,
    channels: config.bot.channel ? [config.bot.channel] : []
  });

  // Listen for all messages in the channel
  chatClient.onMessage((channel, user, message, _msg) => {
    console.log(`[${new Date().toISOString()}] #${channel} <${user}>: ${message}`);
  });

  // Listen for connection events
  chatClient.onConnect(() => {
    console.log('Connected to Twitch chat!');
  });

  chatClient.onDisconnect((manually) => {
    console.log(`Disconnected from Twitch chat ${manually ? 'manually' : 'automatically'}`);
  });

  // Handle authentication failures
  chatClient.onAuthenticationFailure((message) => {
    console.error('Authentication failed:', message);
  });

  // Connect to chat
  chatClient.connect();

  console.log('Bot initialized successfully!');
  if (config.bot.channel) {
    console.log(`Listening to messages in channel: ${config.bot.channel}`);
  }
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});