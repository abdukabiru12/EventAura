
import React, { useState } from 'react';
import type { EventDetails, LogoFile } from '../types';
import { UploadIcon } from './Icons';

interface EventFormProps {
  eventDetails: EventDetails;
  setEventDetails: React.Dispatch<React.SetStateAction<EventDetails>>;
  mainLogo: LogoFile | null;
  setMainLogo: React.Dispatch<React.SetStateAction<LogoFile | null>>;
  otherLogos: LogoFile[];
  setOtherLogos: React.Dispatch<React.SetStateAction<LogoFile[]>>;
  onSubmit: () => void;
  isLoading: boolean;
}

const inputBaseClasses = "w-full px-4 py-3 rounded-md bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-shadow duration-300";
const labelBaseClasses = "block text-sm font-medium text-slate-300 mb-2";

const ImagePreview: React.FC<{ logoFile: LogoFile; onRemove: () => void }> = ({ logoFile, onRemove }) => (
    <div className="relative group w-24 h-24 bg-slate-800 border-2 border-dashed border-slate-700 rounded-lg flex items-center justify-center">
        <img src={logoFile.previewUrl} alt={logoFile.file.name} className="max-w-full max-h-full object-contain rounded-md" />
        <button
            onClick={onRemove}
            className="absolute top-0 right-0 -mt-2 -mr-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Remove image"
        >
            &times;
        </button>
    </div>
);


export const EventForm: React.FC<EventFormProps> = ({
  eventDetails,
  setEventDetails,
  mainLogo,
  setMainLogo,
  otherLogos,
  setOtherLogos,
  onSubmit,
  isLoading,
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEventDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleMainLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setMainLogo({ file, previewUrl: URL.createObjectURL(file) });
    }
  };

  const handleOtherLogosChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const newLogoFiles = files.map(file => ({ file, previewUrl: URL.createObjectURL(file) }));
      setOtherLogos(prev => [...prev, ...newLogoFiles]);
    }
  };
  
  const removeOtherLogo = (index: number) => {
    setOtherLogos(prev => prev.filter((_, i) => i !== index));
  };


  return (
    <div className="w-full max-w-2xl p-8 space-y-8 bg-slate-900/80 backdrop-blur-sm rounded-2xl border border-slate-700 shadow-2xl shadow-cyan-500/10">
      <h2 className="text-3xl font-bold text-center text-white tracking-wider">Create Your Event Poster</h2>
      <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
        
        {/* Logo Uploaders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className={labelBaseClasses}>Main Company Logo*</label>
                 {!mainLogo ? (
                    <label htmlFor="main-logo-input" className="cursor-pointer w-full h-24 flex flex-col items-center justify-center border-2 border-dashed border-slate-700 rounded-lg text-slate-500 hover:border-cyan-400 hover:text-cyan-400 transition-colors">
                        <UploadIcon />
                        <span>Upload Logo</span>
                    </label>
                 ) : (
                    <ImagePreview logoFile={mainLogo} onRemove={() => setMainLogo(null)} />
                 )}
                <input id="main-logo-input" type="file" className="hidden" accept="image/png, image/jpeg" onChange={handleMainLogoChange} />
            </div>
            <div>
                <label className={labelBaseClasses}>Sponsor/Partner Logos</label>
                <div className="flex flex-wrap gap-2">
                    {otherLogos.map((logo, index) => (
                        <ImagePreview key={index} logoFile={logo} onRemove={() => removeOtherLogo(index)} />
                    ))}
                    <label htmlFor="other-logos-input" className="cursor-pointer w-24 h-24 flex flex-col items-center justify-center border-2 border-dashed border-slate-700 rounded-lg text-slate-500 hover:border-cyan-400 hover:text-cyan-400 transition-colors">
                        <UploadIcon />
                        <span>Add More</span>
                    </label>
                </div>
                <input id="other-logos-input" type="file" multiple className="hidden" accept="image/png, image/jpeg" onChange={handleOtherLogosChange} />
            </div>
        </div>

        {/* Text Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="title" className={labelBaseClasses}>Event Title*</label>
            <input type="text" name="title" id="title" required className={inputBaseClasses} value={eventDetails.title} onChange={handleInputChange} />
          </div>
          <div>
            <label htmlFor="dateTime" className={labelBaseClasses}>Date & Time* (incl. Timezone)</label>
            <input type="text" name="dateTime" id="dateTime" required className={inputBaseClasses} placeholder="e.g., Oct 26, 2024, 7:00 PM PST" value={eventDetails.dateTime} onChange={handleInputChange} />
          </div>
        </div>

        <div>
          <label htmlFor="location" className={labelBaseClasses}>Location or Platform Link*</label>
          <input type="text" name="location" id="location" required className={inputBaseClasses} placeholder="e.g., 123 Future St, Neo-City or meet.google.com/xyz" value={eventDetails.location} onChange={handleInputChange} />
        </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="platform" className={labelBaseClasses}>Platform Type</label>
                <select name="platform" id="platform" className={inputBaseClasses} value={eventDetails.platform} onChange={handleInputChange}>
                    <option>Physical</option>
                    <option>Google Meet</option>
                    <option>Twitter Space</option>
                    <option>Zoom</option>
                    <option>Other</option>
                </select>
            </div>
            <div>
              <label htmlFor="mapLocation" className={labelBaseClasses}>Map Location* (City, Country)</label>
              <input type="text" name="mapLocation" id="mapLocation" required className={inputBaseClasses} placeholder="e.g., San Francisco, USA" value={eventDetails.mapLocation} onChange={handleInputChange} />
            </div>
        </div>
        
        <div>
          <label htmlFor="tagline" className={labelBaseClasses}>Tagline or Short Description</label>
          <textarea name="tagline" id="tagline" rows={2} className={inputBaseClasses} value={eventDetails.tagline} onChange={handleInputChange}></textarea>
        </div>

        <button type="submit" disabled={isLoading || !mainLogo} className="w-full flex justify-center items-center px-6 py-4 rounded-md bg-cyan-500 text-slate-900 font-bold text-lg hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-400 transition-all duration-300 disabled:bg-slate-700 disabled:cursor-not-allowed disabled:text-slate-500">
          {isLoading ? 'Generating Your Masterpiece...' : 'Generate Poster'}
        </button>
      </form>
    </div>
  );
};
