import React from "react";

function Footer() {
    return (
        <footer id="footer-sec">
            <div className="bottom-container">
                <a className="footer-link" href="#profile">About Me</a>
                <a className="footer-link" href="#projects">Projects</a>
                <a className="footer-link" href="#skills">Skills</a>
                <a className="footer-link" href="#contact-me">Contact</a>
                <p className="footer-name">&copy; {new Date().getFullYear()} My Portfolio</p>
                <span className="back-to-top">
                    <svg onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" class="bi bi-arrow-up-circle" viewBox="0 0 16 16">
                        <path fill-rule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-7.5 3.5a.5.5 0 0 1-1 0V5.707L5.354 7.854a.5.5 0 1 1-.708-.708l3-3a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 5.707z"/>
                        <title>Back to top</title>
                    </svg>
                </span>
            </div>
        </footer>
    );
}

export default Footer;