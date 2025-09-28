import 'dotenv/config';

interface Config {
  twitch: {
    clientId: string;
    clientSecret: string;
    accessToken?: string;
    refreshToken?: string;
  };
  bot: {
    username?: string;
    channel?: string;
  };
}

function getRequiredEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const config: Config = {
  twitch: {
    clientId: getRequiredEnv('TWITCH_CLIENT_ID'),
    clientSecret: getRequiredEnv('TWITCH_CLIENT_SECRET'),
    ...(process.env.TWITCH_ACCESS_TOKEN && { accessToken: process.env.TWITCH_ACCESS_TOKEN }),
    ...(process.env.TWITCH_REFRESH_TOKEN && { refreshToken: process.env.TWITCH_REFRESH_TOKEN }),
  },
  bot: {
    ...(process.env.BOT_USERNAME && { username: process.env.BOT_USERNAME }),
    ...(process.env.CHANNEL_NAME && { channel: process.env.CHANNEL_NAME }),
  },
};