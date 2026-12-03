import React, { useState, useEffect } from 'react';
import { FOOTER_QUOTES } from '../constants';
import { FooterWatermark } from '../bridge';

const Footer: React.FC = () => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    let fadeTimer: number | undefined;
    const interval = window.setInterval(() => {
      setIsFading(true);
      fadeTimer = window.setTimeout(() => {
        setQuoteIndex((prevIndex) => (prevIndex + 1) % FOOTER_QUOTES.length);
        setIsFading(false);
      }, 350);
    }, 6000);

    return () => {
      window.clearInterval(interval);
      if (fadeTimer !== undefined) {
        window.clearTimeout(fadeTimer);
      }
    };
  }, []);

  const currentQuote = FOOTER_QUOTES[quoteIndex];

  return (
    <div className="mt-auto border-t border-[#263248] bg-[#090D16]">
      <div className="max-w-[1600px] mx-auto px-4 py-2.5 flex flex-wrap justify-between items-center gap-3 text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <a
            href="https://www.youtube.com/@luke1618gamer"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="hover:text-amber-400 transition-colors"
          >
            YouTube
          </a>
          <span className="text-[#263248]">·</span>
          <a
            href="https://www.tiktok.com/@hoangcao2704"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="hover:text-cyan-400 transition-colors"
          >
            TikTok
          </a>
          <span className="text-[#263248]">·</span>
          <a
            href="https://www.linkedin.com/in/hoangminhcao"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-amber-400 transition-colors"
          >
            LinkedIn
          </a>
        </div>

        <p
          className={`italic text-slate-300 transition-opacity duration-300 max-w-xl truncate ${
            isFading ? 'opacity-0' : 'opacity-100'
          }`}
          title={currentQuote.quote}
        >
          &ldquo;{currentQuote.quote}&rdquo;
        </p>
      </div>
      <FooterWatermark pipeline="A" appLabel="Step 5 · Packaging, SEO & Launch Cockpit" />
    </div>
  );
};

export default Footer;
