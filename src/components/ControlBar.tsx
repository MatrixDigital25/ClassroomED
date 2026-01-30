import { useState, useEffect, useCallback } from 'react';
import { Mic, MicOff, Video, VideoOff, Monitor, PhoneOff } from 'lucide-react';
import {
    useLocalParticipant,
    useRoomContext,
} from '@livekit/components-react';

interface ControlBarProps {
    onLeave: () => void;
}

export function ControlBar({ onLeave }: ControlBarProps) {
    const [isVisible, setIsVisible] = useState(true);
    const [lastActivity, setLastActivity] = useState(Date.now());
    const { localParticipant } = useLocalParticipant();
    const room = useRoomContext();

    const [isMicEnabled, setIsMicEnabled] = useState(true);
    const [isCameraEnabled, setIsCameraEnabled] = useState(true);
    const [isScreenSharing, setIsScreenSharing] = useState(false);

    // Auto-hide control bar after inactivity
    useEffect(() => {
        const handleActivity = () => {
            setLastActivity(Date.now());
            setIsVisible(true);
        };

        window.addEventListener('mousemove', handleActivity);
        window.addEventListener('keydown', handleActivity);
        window.addEventListener('touchstart', handleActivity);

        const interval = setInterval(() => {
            if (Date.now() - lastActivity > 3000) {
                setIsVisible(false);
            }
        }, 1000);

        return () => {
            window.removeEventListener('mousemove', handleActivity);
            window.removeEventListener('keydown', handleActivity);
            window.removeEventListener('touchstart', handleActivity);
            clearInterval(interval);
        };
    }, [lastActivity]);

    // Sync state with LiveKit
    useEffect(() => {
        if (localParticipant) {
            setIsMicEnabled(localParticipant.isMicrophoneEnabled);
            setIsCameraEnabled(localParticipant.isCameraEnabled);
            setIsScreenSharing(localParticipant.isScreenShareEnabled);
        }
    }, [localParticipant]);

    const toggleMic = useCallback(async () => {
        if (localParticipant) {
            await localParticipant.setMicrophoneEnabled(!isMicEnabled);
            setIsMicEnabled(!isMicEnabled);
        }
    }, [localParticipant, isMicEnabled]);

    const toggleCamera = useCallback(async () => {
        if (localParticipant) {
            await localParticipant.setCameraEnabled(!isCameraEnabled);
            setIsCameraEnabled(!isCameraEnabled);
        }
    }, [localParticipant, isCameraEnabled]);

    const toggleScreenShare = useCallback(async () => {
        if (localParticipant) {
            await localParticipant.setScreenShareEnabled(!isScreenSharing);
            setIsScreenSharing(!isScreenSharing);
        }
    }, [localParticipant, isScreenSharing]);

    const handleLeave = useCallback(async () => {
        await room.disconnect();
        onLeave();
    }, [room, onLeave]);

    return (
        <div className={`floating-control-bar ${isVisible ? '' : 'hidden'}`}>
            {/* Mic Toggle */}
            <button
                className={`control-btn ${!isMicEnabled ? 'off' : ''}`}
                onClick={toggleMic}
                title={isMicEnabled ? 'Mute microphone' : 'Unmute microphone'}
            >
                {isMicEnabled ? <Mic size={20} /> : <MicOff size={20} />}
            </button>

            {/* Camera Toggle */}
            <button
                className={`control-btn ${!isCameraEnabled ? 'off' : ''}`}
                onClick={toggleCamera}
                title={isCameraEnabled ? 'Turn off camera' : 'Turn on camera'}
            >
                {isCameraEnabled ? <Video size={20} /> : <VideoOff size={20} />}
            </button>

            {/* Screen Share */}
            <button
                className={`control-btn ${isScreenSharing ? 'active' : ''}`}
                onClick={toggleScreenShare}
                title={isScreenSharing ? 'Stop sharing' : 'Share screen'}
            >
                <Monitor size={20} />
            </button>

            <div className="control-divider" />

            {/* Leave Call */}
            <button
                className="control-btn end-call"
                onClick={handleLeave}
                title="Leave classroom"
            >
                <PhoneOff size={20} />
            </button>
        </div>
    );
}
