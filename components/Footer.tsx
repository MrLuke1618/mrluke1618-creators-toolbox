
import React, { useState, useEffect } from 'react';
import { FOOTER_QUOTES } from '../constants';

const Footer: React.FC = () => {
    const [quoteIndex, setQuoteIndex] = useState(0);
    const [isFading, setIsFading] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsFading(true);
            setTimeout(() => {
                setQuoteIndex((prevIndex) => (prevIndex + 1) % FOOTER_QUOTES.length);
                setIsFading(false);
            }, 500); // fade out duration
        }, 5000); // Change quote every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const currentQuote = FOOTER_QUOTES[quoteIndex];

    return (
        <footer className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-4 mt-12">
            <div className="container mx-auto px-4 flex justify-between items-center gap-4">
                {/* Left: Social Links */}
                <div className="flex items-center space-x-3">
                    <a href="https://www.youtube.com/@luke1618gamer" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-white/70 text-xl transition-colors duration-300 hover:text-white">
                        <i className="fab fa-youtube"></i>
                    </a>
                    <a href="https://www.tiktok.com/@hoangcao2704" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-white/70 text-xl transition-colors duration-300 hover:text-white">
                        <i className="fab fa-tiktok"></i>
                    </a>
                    <a href="https://www.linkedin.com/in/hoangminhcao" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/70 text-xl transition-colors duration-300 hover:text-white">
                        <i className="fab fa-linkedin"></i>
                    </a>
                </div>

                {/* Center: Quote */}
                <div className="text-center flex-1 px-2 hidden sm:block">
                    <div className={`transition-opacity duration-500 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
                        <p className="italic text-white/90 text-sm truncate" title={currentQuote.quote}>"{currentQuote.quote}"</p>
                    </div>
                </div>

                {/* Right: Copyright */}
                <p className="text-white/70 text-xs sm:text-sm whitespace-nowrap">
                    &copy; {new Date().getFullYear()} MrLuke1618
                </p>
            </div>
        </footer>
    );
};

export default Footer;
