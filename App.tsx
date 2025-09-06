
import React, { useState } from 'react';
import type { EventDetails, LogoFile } from './types';
import { generateEventPoster } from './services/geminiService';
import { EventForm } from './components/EventForm';
import { PosterDisplay } from './components/PosterDisplay';

function App() {
  const [eventDetails, setEventDetails] = useState<EventDetails>({
    title: 'AI & The Future of Design',
    dateTime: 'December 12, 2024, 6:00 PM UTC',
    location: 'Virtual Event - Link in Bio',
    platform: 'Twitter Space',
    mapLocation: 'Global',
    tagline: 'Exploring the intersection of creativity and technology.',
  });
  const [mainLogo, setMainLogo] = useState<LogoFile | null>(null);
  const [otherLogos, setOtherLogos] = useState<LogoFile[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!mainLogo) {
      setError('Please upload a main logo.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const otherLogoFiles = otherLogos.map(logo => logo.file);
      const result = await generateEventPoster(eventDetails, mainLogo.file, otherLogoFiles);
      setGeneratedImageUrl(result.imageUrl);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 text-white font-sans overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-900"></div>
            <div className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan-500/20 blur-3xl animate-pulse delay-1000"></div>
        </div>

        <main className="relative z-10 p-4 md:p-8 flex flex-col items-center justify-center">
             <header className="text-center mb-10">
                <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
                    Nano Banana
                </h1>
                <p className="mt-2 text-lg text-slate-300">AI-Powered Event Poster Generator</p>
            </header>

            <div className="flex flex-col lg:flex-row gap-8 w-full max-w-7xl">
                <div className="flex-1">
                    <EventForm
                        eventDetails={eventDetails}
                        setEventDetails={setEventDetails}
                        mainLogo={mainLogo}
                        setMainLogo={setMainLogo}
                        otherLogos={otherLogos}
                        setOtherLogos={setOtherLogos}
                        onSubmit={handleSubmit}
                        isLoading={isLoading}
                    />
                </div>
                <div className="flex-1 flex items-center justify-center">
                    <PosterDisplay
                        imageUrl={generatedImageUrl}
                        isLoading={isLoading}
                        error={error}
                    />
                </div>
            </div>

            <footer className="text-center mt-12 text-slate-500">
                <p>Powered by Google Gemini. Design your next event with AI.</p>
            </footer>
        </main>
    </div>
  );
}

export default App;
