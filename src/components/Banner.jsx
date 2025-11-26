import React, { useState, useEffect } from 'react';
import { BASE_URL, API_KEY } from '../services/api';
import Modal from './Modal';
import './Banner.css';

function Banner() {
    const [movie, setMovie] = useState(null);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        async function fetchData() {
            const response = await fetch(
                `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_networks=213`
            );
            const data = await response.json();
            const randomMovie = data.results[Math.floor(Math.random() * data.results.length)];
            setMovie(randomMovie);
        }
        fetchData();
    }, []);

    const truncate = (str, n) => {
        return str?.length > n ? str.substr(0, n - 1) + '...' : str;
    };

    const handlePlayClick = () => {
        setShowModal(true);
    };

    if (!movie) return null;

    return (
        <>
            <header
                className="banner"
                style={{
                    backgroundImage: `url(https://image.tmdb.org/t/p/original${movie?.backdrop_path})`,
                }}
            >
                <div className="banner-contents">
                    <h1 className="banner-title">
                        {movie?.title || movie?.name || movie?.original_name}
                    </h1>
                    <div className="banner-buttons">
                        <button className="banner-button banner-play" onClick={handlePlayClick}>
                            ▶ Play
                        </button>
                        <button className="banner-button">+ My List</button>
                    </div>
                    <p className="banner-description">
                        {truncate(movie?.overview, 150)}
                    </p>
                </div>
                <div className="banner-fadeBottom" />
            </header>

            {showModal && (
                <Modal movie={movie} onClose={() => setShowModal(false)} />
            )}
        </>
    );
}
export default Banner;