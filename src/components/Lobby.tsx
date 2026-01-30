import { useState, useRef, useEffect } from 'react';
import { Video, VideoOff, Mic, MicOff, User } from 'lucide-react';

interface LobbyProps {
  onJoin: (name: string, roomId: string) => void;
}

export function Lobby({ onJoin }: LobbyProps) {
  const [name, setName] = useState('');
  const [roomId, setRoomId] = useState('');
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Get user media for preview
    const startPreview = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: videoEnabled,
          audio: audioEnabled,
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (error) {
        console.error('Error accessing media devices:', error);
      }
    };

    if (videoEnabled) {
      startPreview();
    }

    return () => {
      // Cleanup stream on unmount
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [videoEnabled]);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && roomId.trim()) {
      // Stop preview stream before joining
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      onJoin(name.trim(), roomId.trim());
    }
  };

  const toggleVideo = () => {
    if (stream && !videoEnabled) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setVideoEnabled(!videoEnabled);
  };

  const toggleAudio = () => {
    setAudioEnabled(!audioEnabled);
    if (stream) {
      stream.getAudioTracks().forEach(track => {
        track.enabled = !audioEnabled;
      });
    }
  };

  return (
    <div className="lobby-container">
      <div className="lobby-card animate-fade-in-up">
        <div className="lobby-preview">
          {videoEnabled && stream ? (
            <video ref={videoRef} autoPlay muted playsInline />
          ) : (
            <div className="lobby-preview-placeholder">
              <User size={64} strokeWidth={1.5} />
            </div>
          )}
        </div>

        <div className="lobby-content">
          <h1 className="lobby-title">Nexus Classroom</h1>
          <p className="lobby-subtitle">Join your virtual classroom</p>

          <form className="lobby-form" onSubmit={handleJoin}>
            <input
              type="text"
              className="input"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="text"
              className="input"
              placeholder="Room ID (e.g., math-101)"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              required
            />

            <div className="lobby-device-toggle">
              <button
                type="button"
                className={`device-toggle-btn ${!videoEnabled ? 'off' : ''}`}
                onClick={toggleVideo}
                title={videoEnabled ? 'Turn off camera' : 'Turn on camera'}
              >
                {videoEnabled ? <Video size={20} /> : <VideoOff size={20} />}
              </button>
              <button
                type="button"
                className={`device-toggle-btn ${!audioEnabled ? 'off' : ''}`}
                onClick={toggleAudio}
                title={audioEnabled ? 'Mute microphone' : 'Unmute microphone'}
              >
                {audioEnabled ? <Mic size={20} /> : <MicOff size={20} />}
              </button>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '8px' }}
            >
              Join Classroom
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
