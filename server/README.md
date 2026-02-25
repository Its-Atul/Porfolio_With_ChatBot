# Portfolio Server

Express.js backend that proxies chat messages to the Anthropic Claude API.

## Stack

- Node.js + Express 4
- Anthropic SDK (`@anthropic-ai/sdk`)
- CORS, dotenv

## Commands

```bash
npm install       # install dependencies
npm run dev       # start with nodemon (auto-restarts on file change)
npm start         # plain node (production)
```

## Endpoints

| Method | Route | Description |
|---|---|---|
| GET | `/` | Health check |
| POST | `/api/chat` | Send messages to Claude, get AI reply |

## Environment

Copy `.env.example` to `.env` and fill in your key:

```bash
cp .env.example .env
```

```env
ANTHROPIC_API_KEY=sk-ant-your-key-here
PORT=5000
```

See the [root README](../README.md) for full setup instructions.
