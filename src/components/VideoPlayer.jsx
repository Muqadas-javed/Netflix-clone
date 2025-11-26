import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './VideoPlayer.css';

function VideoPlayer({ videoKey, onClose }) {
    const navigate = useNavigate();

    useEffect(() => {
        // Optional: Update URL when video player opens
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [onClose]);

    return (
        <div className="video-player-container">
            <button className="video-close-btn" onClick={onClose}>
                ← Back
            </button>

            <div className="video-wrapper">
                <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&controls=1&rel=0&modestbranding=1`}
                    title="Video Player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                ></iframe>
            </div>
        </div>
    );
}

export default VideoPlayer;