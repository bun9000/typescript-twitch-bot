# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

TypeScript Twitch bot built with the Twurple library ecosystem for Twitch API integration, chat functionality, and EventSub events.

## Development Commands

```bash
npm run dev      # Start development server with hot reloading (nodemon + tsx)
npm run build    # Compile TypeScript to JavaScript (output to ./dist)
npm start        # Run compiled production code from dist/index.js
npm test         # Tests not yet implemented
```

## Architecture

### Core Structure
- **src/config.ts**: Centralized configuration management with environment variable validation
- **src/index.ts**: Main entry point - initializes Twitch authentication and API client
- Uses ES modules (`"type": "module"` in package.json)
- TypeScript strict mode enabled with comprehensive type checking

### Twurple Integration
The project uses four main Twurple packages:
- `@twurple/api`: Twitch API client for helix endpoints
- `@twurple/auth`: RefreshingAuthProvider for token management
- `@twurple/chat`: Chat bot functionality (imported but not yet implemented)
- `@twurple/eventsub-ws`: WebSocket EventSub listener (imported but not yet implemented)

### Environment Configuration
Create `.env` from `.env.example` with:
- `TWITCH_CLIENT_ID`: Required - Twitch app client ID
- `TWITCH_CLIENT_SECRET`: Required - Twitch app client secret
- `TWITCH_ACCESS_TOKEN`: Optional - Bot account token
- `TWITCH_REFRESH_TOKEN`: Optional - Token refresh capability
- `BOT_USERNAME`: Bot's Twitch username
- `CHANNEL_NAME`: Target channel to operate in

Configuration is validated at runtime through the config module, which throws errors for missing required fields.

## Key Implementation Notes

### Authentication Flow
Uses RefreshingAuthProvider with client credentials and refresh token for automatic token renewal. The auth provider is configured with:
- Client credentials from environment
- Refresh token persistence (implementation pending)
- Automatic token refresh on expiry

### TypeScript Configuration
- Target: ESNext with ES2022 module resolution
- Strict mode with all type checking flags enabled
- Source maps and declarations generated
- Output directory: `./dist`

### Current State
Project is in initial setup phase with:
- Authentication provider configured
- API client initialized
- Chat and EventSub modules imported but not connected
- No command handlers or event listeners implemented yet

When implementing new features:
1. Maintain strict TypeScript typing
2. Follow the established pattern of configuration through environment variables
3. Keep authentication logic centralized through the RefreshingAuthProvider
4. Use the existing Twurple client instances rather than creating new ones