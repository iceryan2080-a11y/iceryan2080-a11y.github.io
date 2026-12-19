import React from 'react';
import { useTheme } from '../context/ThemeContext';
import spider from '../assets/nefila-spider.webm';

export default function VideoBackground() {
  const { theme } = useTheme();
  if (theme !== 'dark') return null;

  return (
    <video
      className="videoBackground"
      src={spider}
      autoPlay
      muted
      loop
      playsInline
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
