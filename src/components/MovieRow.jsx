import React, { useState, useEffect } from 'react';
import { BASE_URL } from '../services/api';
import Modal from './Modal';
import './MovieRow.css';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';

function MovieRow({ title, fetchUrl, isLargeRow = false }) {
    const [movies, setMovies] = useState([]);
    const [selectedMovie, setSelectedMovie] = useState(null);

    useEffect(() => {
        async function fetchData() {
            const response = await fetch(BASE_URL + fetchUrl);
            const data = await response.json();
            setMovies(data.results);
        }
        fetchData();
    }, [fetchUrl]);

    const handleClick = (movie) => {
        setSelectedMovie(movie);
    };

    return (
        <div className="row">
            <h2 className="row-title">{title}</h2>
            <div className="row-posters">
                {movies.map((movie) => (
                    <img
                        key={movie.id}
                        onClick={() => handleClick(movie)}
                        className={`row-poster ${isLargeRow && 'row-posterLarge'}`}
                        src={`${IMAGE_BASE_URL}${isLargeRow ? movie.poster_path : movie.backdrop_path
                            }`}
                        alt={movie.name}
                    />
                ))}
            </div>

            {selectedMovie && (
                <Modal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
            )}
        </div>
    );
}

export default MovieRow;