// LiveKit default styles are applied via CSS overrides in index.css
import {
    LiveKitRoom,
    GridLayout,
    ParticipantTile,
    useTracks,
    RoomAudioRenderer,
} from '@livekit/components-react';
import { Track } from 'livekit-client';
import { ControlBar } from './ControlBar';
import { Users } from 'lucide-react';

interface VideoRoomProps {
    token: string;
    roomName: string;
    onLeave: () => void;
}

function VideoGrid() {
    const tracks = useTracks(
        [
            { source: Track.Source.Camera, withPlaceholder: true },
            { source: Track.Source.ScreenShare, withPlaceholder: false },
        ],
        { onlySubscribed: false }
    );

    return (
        <GridLayout tracks={tracks} style={{ height: 'calc(100vh - 56px)' }}>
            <ParticipantTile />
        </GridLayout>
    );
}

export function VideoRoom({ token, roomName, onLeave }: VideoRoomProps) {
    const serverUrl = import.meta.env.VITE_LIVEKIT_URL;

    return (
        <LiveKitRoom
            token={token}
            serverUrl={serverUrl}
            connect={true}
            video={true}
            audio={true}
            data-lk-theme="default"
            style={{ height: '100vh' }}
        >
            <div className="video-room-container">
                <header className="video-room-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Users size={20} />
                        <span className="video-room-title">{roomName}</span>
                    </div>
                </header>

                <div className="video-room-main">
                    <VideoGrid />
                </div>

                <ControlBar onLeave={onLeave} />
                <RoomAudioRenderer />
            </div>
        </LiveKitRoom>
    );
}
