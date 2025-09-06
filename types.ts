
export interface EventDetails {
  title: string;
  dateTime: string;
  location: string;
  platform: 'Physical' | 'Google Meet' | 'Twitter Space' | 'Zoom' | 'Other';
  mapLocation: string;
  tagline: string;
}

export interface LogoFile {
  file: File;
  previewUrl: string;
}
