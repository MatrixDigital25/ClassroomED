import express from 'express';
import cors from 'cors';
import { AccessToken } from 'livekit-server-sdk';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Default credentials - override with environment variables in production
const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY || 'APIGVqiekkGS9jH';
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET || 'cRyxJejxDlfk1bAc38ogjK72GfmdYkSGn7l58FNZw2cB';

app.post('/api/token', async (req, res) => {
    try {
        const { name, roomId } = req.body;

        if (!name || !roomId) {
            return res.status(400).json({ error: 'Name and roomId are required' });
        }

        const at = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
            identity: name,
            ttl: '6h', // Token valid for 6 hours
        });

        at.addGrant({
            roomJoin: true,
            room: roomId,
            canPublish: true,
            canSubscribe: true,
        });

        const token = await at.toJwt();
        res.json({ token });
    } catch (error) {
        console.error('Token generation error:', error);
        res.status(500).json({ error: 'Failed to generate token' });
    }
});

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║   🎓 Nexus Classroom Token Server                        ║
║                                                          ║
║   Server running on http://localhost:${PORT}              ║
║                                                          ║
║   Endpoints:                                             ║
║   POST /api/token  - Generate LiveKit access token       ║
║   GET  /health     - Health check                        ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
  `);
});
