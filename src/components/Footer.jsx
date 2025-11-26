import React from 'react';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-links">
                    <a href="#faq">FAQ</a>
                    <a href="#help">Help Center</a>
                    <a href="#account">Account</a>
                    <a href="#media">Media Center</a>
                    <a href="#relations">Investor Relations</a>
                    <a href="#jobs">Jobs</a>
                    <a href="#terms">Terms of Use</a>
                    <a href="#privacy">Privacy</a>
                    <a href="#contact">Contact Us</a>
                </div>
                <p className="footer-copyright">© 2024 Netflix Clone</p>
            </div>
        </footer>
    );
}

export default Footer;