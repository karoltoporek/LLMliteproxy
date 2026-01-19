# LiteCopilot Frontend

Modern, lightweight chat UI for GitHub Copilot models. Built with Next.js, React, and Tailwind CSS.

## Features

- 🎨 Clean, modern design inspired by Lobe Chat
- 🌓 Dark mode support
- 📊 Real-time token counter
- 🤖 Model selector (7 GitHub Copilot models)
- ⚡ Fast and responsive
- 💬 Conversation history

## Models Supported

- GPT-4
- GPT-4o
- GPT-3.5 Turbo
- GPT-4.1
- GPT-5 Mini
- Grok Code Fast
- Claude Haiku 4.5

## Setup

```bash
cd frontend
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Architecture

- **Frontend**: Next.js 15 + React 19 + TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Token Counting**: js-tiktoken
- **API**: Connects to FastAPI backend at `http://localhost:4000`

## API Integration

The frontend expects the FastAPI backend to have:

```
POST /proxy
{
  "model": "github_copilot/gpt-4o",
  "messages": [{"role": "user", "content": "..."}],
  "stream": false
}
```

Response format:
```json
{
  "choices": [{"message": {"content": "..."}}],
  "usage": {
    "prompt_tokens": 10,
    "completion_tokens": 20
  }
}
```
