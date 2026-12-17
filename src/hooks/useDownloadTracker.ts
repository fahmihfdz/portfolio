import { useState } from 'react';

export function useDownloadTracker() {
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem('cv_download_count');
    return saved ? parseInt(saved, 10) || 0 : 0;
  });

  const trackDownload = () => {
    setCount((prev) => {
      const newCount = prev + 1;
      localStorage.setItem('cv_download_count', String(newCount));
      return newCount;
    });
  };

  return { count, trackDownload };
}
