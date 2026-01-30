import type { VercelRequest, VercelResponse } from '@vercel/node';
import { AccessToken } from 'livekit-server-sdk';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    // Enable CORS for local development
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    try {
        const { name, roomId } = req.body;

        if (!name || !roomId) {
            return res.status(400).json({ error: 'Name and roomId are required' });
        }

        const apiKey = process.env.LIVEKIT_API_KEY;
        const apiSecret = process.env.LIVEKIT_API_SECRET;

        if (!apiKey || !apiSecret) {
            console.error('LiveKit credentials not configured');
            return res.status(500).json({ error: 'Server configuration error' });
        }

        const at = new AccessToken(apiKey, apiSecret, {
            identity: name,
            ttl: '6h',
        });

        at.addGrant({
            roomJoin: true,
            room: roomId,
            canPublish: true,
            canSubscribe: true,
        });

        const token = await at.toJwt();
        return res.status(200).json({ token });
    } catch (error) {
        console.error('Token generation error:', error);
        return res.status(500).json({ error: 'Failed to generate token' });
    }
}
