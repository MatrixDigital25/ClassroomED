# Nexus Classroom

A modern video conferencing platform for online education built with React, TypeScript, and LiveKit.

## Features

- 🎥 **HD Video Conferencing** - Powered by LiveKit WebRTC
- 🎨 **Focused Studio Design** - Dark theme with Indigo accents
- 🔇 **Floating Control Bar** - Auto-hides after 3 seconds of inactivity
- 🗣️ **Speaking Indicators** - Glowing border when participants speak
- 📱 **Responsive** - Works on desktop and mobile

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Token Server

Open a terminal and run:

```bash
npm run dev:server
```

This starts the token server on `http://localhost:3001`

### 3. Start the App

Open another terminal and run:

```bash
npm run dev
```

This starts the app on `http://localhost:5173`

### 4. Open in Browser

- Go to `http://localhost:5173`
- Enter your name and a room ID (e.g., "math-101")
- Click "Join Classroom"

## Testing with Multiple Users

### Same Computer
Open the app in two different browsers (e.g., Chrome + Firefox) and join the same room.

### Different Devices (Same Network)
1. Find your computer's IP: `ipconfig` (look for IPv4 Address)
2. On other devices, open: `http://YOUR_IP:5173`

### Remote Testing with ngrok
```bash
# Install ngrok
npm install -g ngrok

# Expose your app
ngrok http 5173
```

Share the generated URL with anyone to test remotely!

## Project Structure

```
nexus-classroom/
├── src/
│   ├── components/
│   │   ├── Lobby.tsx         # Pre-join screen
│   │   ├── VideoRoom.tsx     # Main conference
│   │   └── ControlBar.tsx    # Floating controls
│   ├── App.tsx               # Main routing
│   └── index.css             # Focused Studio theme
├── server/
│   └── token.js              # LiveKit token server
└── .env                      # LiveKit credentials
```

## LiveKit Credentials

Your credentials are stored in `.env`:

```
VITE_LIVEKIT_URL=wss://video-8u2m8u21.livekit.cloud
VITE_LIVEKIT_API_KEY=your-api-key
VITE_LIVEKIT_API_SECRET=your-api-secret
```

⚠️ **Never commit `.env` to version control!**

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **WebRTC**: LiveKit (@livekit/components-react)
- **Styling**: Vanilla CSS with CSS Variables
- **Icons**: Lucide React
- **Token Server**: Express.js

## License

MIT
