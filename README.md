# Alex Carter — Developer Portfolio + AI Chatbot

A premium, fully animated developer portfolio with an embedded AI chatbot powered by Claude (Anthropic). Built with React 19 + Vite on the frontend and Node.js + Express on the backend.

---

## Features

- **Premium dark UI** — glassmorphism cards, gradient text, ambient cursor glow, scroll progress bar
- **3D animations** — mouse-tracking perspective tilt on Hero code card, project cards, and stat cards
- **Typewriter hero** — cycles through roles with realistic typing/deleting effect
- **Animated skill bars** — shimmer fill animation triggered on scroll into view
- **Floating particle field** — 18 ambient particles in the hero section
- **Tech marquee** — infinite scrolling technology strip in skills section
- **Animated counters** — stat numbers count up when scrolled into view
- **Timeline experience** — animated vertical timeline with staggered reveals
- **Contact form** — focus-animated inputs with success state
- **AI chatbot** — floating panel powered by Claude Sonnet, full markdown rendering, suggestion chips, clear history
- **Fully responsive** — mobile-first, works on all screen sizes
- **Scroll progress bar** — gradient indicator at the top of the page
- **Active nav highlighting** — navbar pill follows the current section

---

## Project Structure

```
application/
├── client/                     # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx      # Glassmorphism sticky nav
│   │   │   ├── Hero.jsx        # Full-screen hero + 3D code card
│   │   │   ├── About.jsx       # Bio + animated stat cards
│   │   │   ├── Skills.jsx      # Skill bars + tech marquee
│   │   │   ├── Projects.jsx    # 3D tilt project cards
│   │   │   ├── Experience.jsx  # Animated timeline
│   │   │   ├── Contact.jsx     # Contact form
│   │   │   └── Chatbot.jsx     # Floating AI chat panel
│   │   ├── App.jsx             # Root — scroll progress + cursor glow
│   │   ├── App.css
│   │   ├── index.css           # Global styles, animations, CSS vars
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js          # Vite + Tailwind + API proxy
│   └── package.json
│
├── server/                     # Node.js + Express backend
│   ├── routes/
│   │   └── chat.js             # POST /api/chat → Claude API
│   ├── index.js                # Express server entry point
│   ├── .env.example            # Environment variable template
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend framework | React 19 + Vite 7 |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion v12 |
| Icons | Lucide React |
| HTTP client | Axios |
| Markdown rendering | react-markdown |
| Backend | Node.js + Express 4 |
| AI | Anthropic Claude Sonnet 4.6 |
| Env management | dotenv |

---

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- An **Anthropic API key** — get one free at [console.anthropic.com](https://console.anthropic.com)

---

## Setup & Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd application
```

### 2. Set up the server

```bash
cd server
npm install

# Create your environment file
cp .env.example .env
```

Open `server/.env` and fill in your API key:

```env
ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
PORT=5000
```

### 3. Set up the client

```bash
cd ../client
npm install
```

Optionally, create `client/.env.local` for a custom API URL:

```env
# Only needed if your server runs on a different port
VITE_API_URL=http://localhost:5000
```

> Note: The Vite dev server already proxies `/api` requests to `http://localhost:5000`, so this is optional.

---

## Running the App

You need **two terminals** — one for the server, one for the client.

### Terminal 1 — Start the server

```bash
cd server
npm run dev        # uses nodemon for auto-restart
# or
npm start          # plain node
```

Server starts at: `http://localhost:5000`

### Terminal 2 — Start the client

```bash
cd client
npm run dev
```

Client starts at: `http://localhost:5173`

Open your browser at **http://localhost:5173** and the portfolio is live. The AI chatbot button is in the bottom-right corner.

---

## Building for Production

### Build the client

```bash
cd client
npm run build      # outputs to client/dist/
npm run preview    # locally preview the production build
```

### Run the server in production

```bash
cd server
npm start
```

For production deployments, consider:
- Serving `client/dist/` as static files from the Express server (or a CDN like Vercel / Netlify)
- Hosting the Express server on Railway, Render, or a VPS
- Setting `NODE_ENV=production` in your environment

---

## Environment Variables

### Server (`server/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `ANTHROPIC_API_KEY` | Yes | — | Your Anthropic API key |
| `PORT` | No | `5000` | Port the Express server listens on |

### Client (`client/.env.local`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `VITE_API_URL` | No | `http://localhost:5000` | Base URL of the backend server |

---

## API Reference

### `POST /api/chat`

Send a conversation history and receive an AI reply.

**Request body:**
```json
{
  "messages": [
    { "role": "user", "content": "What projects has Alex built?" }
  ]
}
```

**Response:**
```json
{
  "reply": "Alex has built several projects including..."
}
```

**Error response:**
```json
{
  "error": "Failed to get response from AI"
}
```

---

## Customising the Portfolio

To make this your own portfolio, update the following:

1. **Chatbot persona** — edit `server/routes/chat.js`, find `PORTFOLIO_SYSTEM_PROMPT` and replace the personal details with your own.

2. **Hero content** — edit `client/src/components/Hero.jsx`:
   - `ROLES` array — your job titles
   - Name in the heading
   - Tagline paragraph

3. **About section** — edit `client/src/components/About.jsx`:
   - `FACTS` array — your location, experience, education
   - `STATS` — your numbers

4. **Skills** — edit `client/src/components/Skills.jsx`:
   - `SKILL_GROUPS` — your tech categories and proficiency levels

5. **Projects** — edit `client/src/components/Projects.jsx`:
   - `PROJECTS` array — your projects, descriptions, GitHub links

6. **Experience** — edit `client/src/components/Experience.jsx`:
   - `EXPERIENCES` array — your job history and bullet points

7. **Contact** — edit `client/src/components/Contact.jsx`:
   - `INFO` array — your email, location, social links

---

## License

MIT — free to use and modify for your own portfolio.
