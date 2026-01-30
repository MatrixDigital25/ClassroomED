import { useState } from 'react';
import { Lobby } from './components/Lobby';
import { VideoRoom } from './components/VideoRoom';
import './index.css';

// Token generation - works for both local dev and Vercel production
async function getToken(name: string, roomId: string): Promise<string> {
  // In production (Vercel), use relative path; in dev, use localhost
  const isDev = import.meta.env.DEV;
  const tokenUrl = isDev ? 'http://localhost:3001/api/token' : '/api/token';

  const response = await fetch(tokenUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, roomId }),
  });

  if (!response.ok) {
    throw new Error('Failed to get token');
  }

  const data = await response.json();
  return data.token;
}

interface RoomState {
  token: string;
  roomName: string;
}

function App() {
  const [roomState, setRoomState] = useState<RoomState | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleJoin = async (name: string, roomId: string) => {
    setIsConnecting(true);
    setError(null);

    try {
      const token = await getToken(name, roomId);
      setRoomState({ token, roomName: roomId });
    } catch (err) {
      setError('Failed to connect. Please try again.');
      console.error('Connection error:', err);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleLeave = () => {
    setRoomState(null);
  };

  if (isConnecting) {
    return (
      <div className="lobby-container">
        <div className="card" style={{ textAlign: 'center', padding: '48px' }}>
          <div style={{ marginBottom: '16px' }}>Connecting...</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            Setting up your classroom
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="lobby-container">
        <div className="card" style={{ textAlign: 'center', padding: '48px' }}>
          <div style={{ marginBottom: '16px', color: 'var(--danger)' }}>{error}</div>
          <button className="btn btn-primary" onClick={() => setError(null)}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (roomState) {
    return (
      <VideoRoom
        token={roomState.token}
        roomName={roomState.roomName}
        onLeave={handleLeave}
      />
    );
  }

  return <Lobby onJoin={handleJoin} />;
}

export default App;
