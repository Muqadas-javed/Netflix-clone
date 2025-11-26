import React, { useState, useEffect } from 'react';
import { BASE_URL, API_KEY } from '../services/api';
import './Modal.css';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';

function Modal({ movie, onClose }) {
    const [trailerKey, setTrailerKey] = useState(null);
    const [showTrailer, setShowTrailer] = useState(false);
    const [fullScreenVideo, setFullScreenVideo] = useState(false);

    useEffect(() => {
        async function fetchTrailer() {
            try {
                const mediaType = movie.media_type || (movie.first_air_date ? 'tv' : 'movie');
                const response = await fetch(
                    `${BASE_URL}/${mediaType}/${movie.id}/videos?api_key=${API_KEY}&language=en-US`
                );
                const data = await response.json();

                // Find trailer or teaser
                const trailer = data.results.find(
                    (video) => video.type === 'Trailer' && video.site === 'YouTube'
                ) || data.results.find(
                    (video) => video.type === 'Teaser' && video.site === 'YouTube'
                );

                if (trailer) {
                    setTrailerKey(trailer.key);
                }
            } catch (error) {
                console.error('Error fetching trailer:', error);
            }
        }

        fetchTrailer();
    }, [movie]);

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                if (fullScreenVideo) {
                    setFullScreenVideo(false);
                } else {
                    onClose();
                }
            }
        };

        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [fullScreenVideo, onClose]);

    const handlePlayTrailer = () => {
        if (trailerKey) {
            setShowTrailer(true);
        }
    };

    const handleWatchNow = () => {
        if (trailerKey) {
            setFullScreenVideo(true);
        }
    };

    if (fullScreenVideo && trailerKey) {
        return (
            <div className="video-fullscreen">
                <button className="video-back-btn" onClick={() => setFullScreenVideo(false)}>
                    ← Back
                </button>
                <div className="video-fullscreen-wrapper">
                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&controls=1&rel=0&modestbranding=1`}
                        title="Video Player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowFullScreen
                    ></iframe>
                </div>
            </div>
        );
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>
                    ×
                </button>

                {showTrailer && trailerKey ? (
                    <div className="modal-trailer">
                        <iframe
                            width="100%"
                            height="400"
                            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                ) : (
                    <img
                        src={`${IMAGE_BASE_URL}${movie.backdrop_path || movie.poster_path}`}
                        alt={movie.title || movie.name}
                        className="modal-image"
                    />
                )}

                <div className="modal-details">
                    <h2>{movie.title || movie.name || movie.original_name}</h2>

                    <div className="modal-buttons">
                        {trailerKey && (
                            <>
                                <button className="modal-play-btn" onClick={handleWatchNow}>
                                    ▶ Watch Now
                                </button>
                                {!showTrailer && (
                                    <button className="modal-play-btn modal-trailer-btn" onClick={handlePlayTrailer}>
                                        🎬 Trailer
                                    </button>
                                )}
                                {showTrailer && (
                                    <button
                                        className="modal-play-btn modal-back-btn"
                                        onClick={() => setShowTrailer(false)}
                                    >
                                        ← Back to Info
                                    </button>
                                )}
                            </>
                        )}
                    </div>

                    <div className="modal-info">
                        <span className="modal-rating">
                            ⭐ {movie.vote_average?.toFixed(1)}
                        </span>
                        <span>{movie.release_date || movie.first_air_date}</span>
                    </div>

                    <p className="modal-overview">{movie.overview}</p>
                </div>
            </div>
        </div>
    );
}

export default Modal;