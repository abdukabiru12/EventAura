import React, { useEffect, useState } from 'react';
import { SpinnerIcon, DownloadIcon } from './Icons';

interface PosterDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

const loadingMessages = [
  "Warming up the design engine...",
  "Sketching holographic maps...",
  "Aligning sponsor logos...",
  "Applying neon finish...",
  "Almost ready to unveil!",
];

export const PosterDisplay: React.FC<PosterDisplayProps> = ({ imageUrl, isLoading, error }) => {
  const [currentMessage, setCurrentMessage] = useState(loadingMessages[0]);

  useEffect(() => {
    // Fix: Use browser-compatible timer type instead of NodeJS.Timeout.
    let interval: ReturnType<typeof setTimeout>;
    if (isLoading) {
      interval = setInterval(() => {
        setCurrentMessage(prev => {
          const currentIndex = loadingMessages.indexOf(prev);
          const nextIndex = (currentIndex + 1) % loadingMessages.length;
          return loadingMessages[nextIndex];
        });
      }, 2500);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isLoading]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center">
          <SpinnerIcon />
          <p className="mt-4 text-lg text-slate-300 font-medium tracking-wide">{currentMessage}</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center text-red-400 bg-red-900/50 p-6 rounded-lg border border-red-700">
          <h3 className="text-xl font-bold mb-2">An Error Occurred</h3>
          <p>{error}</p>
        </div>
      );
    }

    if (imageUrl) {
      return (
        <div className="w-full max-w-md mx-auto">
            <img src={imageUrl} alt="Generated event poster" className="rounded-lg shadow-2xl shadow-purple-500/20 w-full" />
            <a
              href={imageUrl}
              download="event-poster.png"
              className="mt-6 w-full flex justify-center items-center px-6 py-4 rounded-md bg-purple-600 text-white font-bold text-lg hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-purple-500 transition-all duration-300"
            >
              <DownloadIcon/>
              Download Poster
            </a>
        </div>
      );
    }

    return (
        <div className="text-center text-slate-400">
            <h3 className="text-2xl font-bold mb-2 text-white">Your Poster Awaits</h3>
            <p>Fill out the form to generate your unique event poster.</p>
            <div className="mt-8 opacity-20 text-cyan-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            </div>
        </div>
    );
  };

  return (
    <div className="w-full max-w-2xl p-8 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-700 min-h-[600px] transition-all duration-500">
      {renderContent()}
    </div>
  );
};