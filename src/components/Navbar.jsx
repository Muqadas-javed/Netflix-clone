import React, { useState, useEffect } from 'react';
import './Navbar.css';

function Navbar() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setShow(true);
            } else {
                setShow(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${show && 'navbar-black'}`}>
            <div className="navbar-content">
                <h1 className="navbar-logo">NETFLIX</h1>
                <div className="navbar-links">
                    <a href="#home">Home</a>
                    <a href="#series">TV Shows</a>
                    <a href="#movies">Movies</a>
                    <a href="#latest">New & Popular</a>
                    <a href="#list">My List</a>
                </div>
                <img
                    className="navbar-avatar"
                    src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                    alt="Avatar"
                />
            </div>
        </nav>
    );
}

export default Navbar;